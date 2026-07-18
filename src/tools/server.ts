import {
  ChannelType,
} from "discord.js";
import {
  ToolContext,
  ToolResponse,
  ok,
  ensureReady,
  parseArgs,
  getGuild,
} from "./types.js";
import { ListServersSchema, GetServerInfoSchema } from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function listServersHandler(_args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  try {
    const guilds = ctx.client.guilds.cache;
    const lines = guilds.map(
      (g) => `- **${g.name}** (${g.id}) — Members: ${g.memberCount}`
    );
    return ok(`**Servers (${guilds.size}):**\n${lines.join("\n")}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function getServerInfoHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(GetServerInfoSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const channelsByType: Record<string, { id: string; name: string }[]> = {};
    for (const [, channel] of guild.channels.cache) {
      const typeName = ChannelType[channel.type] ?? "Unknown";
      if (!channelsByType[typeName]) channelsByType[typeName] = [];
      channelsByType[typeName].push({ id: channel.id, name: channel.name });
    }

    const sections = Object.entries(channelsByType).map(
      ([type, channels]) =>
        `**${type}:**\n${channels.map((c) => `  - ${c.name} (${c.id})`).join("\n")}`
    );

    const info = [
      `**Name:** ${guild.name}`,
      `**ID:** ${guild.id}`,
      `**Owner:** ${guild.ownerId}`,
      `**Members:** ${guild.memberCount}`,
      `**Roles:** ${guild.roles.cache.size}`,
      `**Boost Level:** ${guild.premiumTier}`,
      `**Boost Count:** ${guild.premiumSubscriptionCount ?? 0}`,
      `**Created:** ${guild.createdAt.toISOString()}`,
      "",
      "**Channels:**",
      ...sections,
    ].join("\n");

    return ok(info);
  } catch (error) {
    return handleDiscordError(error);
  }
}
