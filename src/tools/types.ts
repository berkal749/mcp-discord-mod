import { Client, Guild, GuildMember, PermissionFlagsBits } from "discord.js";
import { ZodSchema } from "zod";

export interface ToolResponse {
  content: { type: string; text: string }[];
  isError?: boolean;
  [key: string]: unknown;
}

export interface ToolContext {
  client: Client;
}

export type ToolHandler<T = unknown> = (args: T, context: ToolContext) => Promise<ToolResponse>;

export function createToolContext(client: Client): ToolContext {
  return { client };
}

export function ok(text: string): ToolResponse {
  return { content: [{ type: "text", text }] };
}

export function err(text: string): ToolResponse {
  return { content: [{ type: "text", text }], isError: true };
}

export function ensureReady(ctx: ToolContext): ToolResponse | null {
  if (!ctx.client.isReady()) {
    return err("Bot is not logged in. Please ensure the bot is connected to Discord.");
  }
  return null;
}

export async function getGuild(ctx: ToolContext, guildId: string): Promise<Guild> {
  return await ctx.client.guilds.fetch(guildId);
}

export async function getMember(ctx: ToolContext, guild: Guild, userId: string): Promise<GuildMember> {
  return await guild.members.fetch(userId);
}

export function parseArgs<T>(schema: ZodSchema<T>, args: unknown): T {
  return schema.parse(args);
}

export function resolvePermissions(allow: string[] = [], deny: string[] = []): { allow: bigint; deny: bigint } {
  const resolve = (perms: string[]) =>
    perms.reduce((acc, p) => {
      const flag = (PermissionFlagsBits as Record<string, bigint | undefined>)[p];
      return flag !== undefined ? acc | flag : acc;
    }, 0n);

  return { allow: resolve(allow), deny: resolve(deny) };
}
