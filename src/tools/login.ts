import { Client } from "discord.js";
import { ToolContext, ToolResponse, ok, err, ensureReady, parseArgs } from "./types.js";
import { LoginSchema } from "../schemas.js";

export async function loginHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const parsed = parseArgs(LoginSchema, args);
  const token = parsed.token ?? process.env.DISCORD_TOKEN;

  if (!token) {
    return err("No token provided. Set DISCORD_TOKEN env var or pass a token argument.");
  }

  if (ctx.client.isReady()) {
    return ok(`Already logged in as ${ctx.client.user.tag}`);
  }

  try {
    await Promise.race([
      new Promise<void>((resolve, reject) => {
        ctx.client.once("ready", () => resolve());
        ctx.client.once("error", reject);
      }),
      ctx.client.login(token),
    ]);

    return ok(`Logged in as ${ctx.client.user!.tag}`);
  } catch (error) {
    return err(`Login failed: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}
