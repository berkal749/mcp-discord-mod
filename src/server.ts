import { Client } from "discord.js";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { ZodError } from "zod";
import { toolList } from "./toolList.js";
import { toolHandlers, createToolContext } from "./tools/tools.js";
import { ToolResponse } from "./tools/types.js";
import * as logger from "./logger.js";

export class DiscordModMCPServer {
  private server: Server;
  private client: Client;
  private logInterval: ReturnType<typeof setInterval> | null = null;

  constructor(client: Client) {
    this.client = client;
    this.server = new Server(
      { name: "mcp-discord-mod", version: "1.0.0" },
      { capabilities: { tools: {} } }
    );
    this.setupHandlers();
  }

  private setupHandlers(): void {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return { tools: toolList };
    });

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      logger.info(`Tool call: ${name}`);

      const handler = toolHandlers[name];
      if (!handler) {
        return {
          content: [{ type: "text" as const, text: `Unknown tool: ${name}` }],
          isError: true,
        };
      }

      try {
        const context = createToolContext(this.client);
        const result = await handler(args ?? {}, context);
        return result as { content: { type: string; text: string }[]; isError?: boolean };
      } catch (error) {
        if (error instanceof ZodError) {
          const messages = error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("\n");
          return {
            content: [{ type: "text" as const, text: `Invalid arguments:\n${messages}` }],
            isError: true,
          };
        }
        const response = error as ToolResponse;
        if (response.isError) {
          return response;
        }
        logger.error(`Tool ${name} failed: ${error}`);
        return {
          content: [{ type: "text" as const, text: `Error: ${error instanceof Error ? error.message : "Unknown error"}` }],
          isError: true,
        };
      }
    });
  }

  async start(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);

    this.client.on("ready", () => {
      logger.info(`Logged in as ${this.client.user?.tag}`);
    });

    this.logInterval = setInterval(() => {
      logger.info(`Client state: ready=${this.client.isReady()}, guilds=${this.client.guilds.cache.size}`);
    }, 300_000);

    logger.info("mcp-discord-mod server started (stdio transport)");
  }

  async stop(): Promise<void> {
    if (this.logInterval) clearInterval(this.logInterval);
    await this.server.close();
    this.client.destroy();
  }
}
