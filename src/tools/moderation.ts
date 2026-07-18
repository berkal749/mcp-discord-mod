import {
  ToolContext,
  ToolResponse,
  ok,
  err,
  ensureReady,
  parseArgs,
  getGuild,
  getMember,
} from "./types.js";
import {
  KickMemberSchema,
  BanMemberSchema,
  UnbanMemberSchema,
  TimeoutMemberSchema,
  WarnMemberSchema,
  ListBansSchema,
  SetNicknameSchema,
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function kickMemberHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(KickMemberSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await getMember(ctx, guild, a.userId);
    await member.kick(a.reason);
    return ok(`Kicked ${member.user.tag} from ${guild.name}`);
  } catch (error) {
    return error as ToolResponse;
  }
}

export async function banMemberHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(BanMemberSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const options: Record<string, unknown> = {};
    if (a.reason) options.reason = a.reason;
    if (a.deleteMessageSeconds !== undefined) options.deleteMessageSeconds = a.deleteMessageSeconds;
    await guild.members.ban(a.userId, options);
    return ok(`Banned user ${a.userId} from ${guild.name}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function unbanMemberHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(UnbanMemberSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    await guild.bans.remove(a.userId, a.reason);
    return ok(`Unbanned user ${a.userId} from ${guild.name}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function timeoutMemberHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(TimeoutMemberSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await getMember(ctx, guild, a.userId);
    const durationMs = a.durationSeconds * 1000;
    if (durationMs === 0) {
      await member.timeout(null);
      return ok(`Cleared timeout for ${member.user.tag}`);
    }
    await member.timeout(durationMs, a.reason);
    const minutes = Math.floor(a.durationSeconds / 60);
    const seconds = a.durationSeconds % 60;
    const durationStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    return ok(`Timed out ${member.user.tag} for ${durationStr}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function warnMemberHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(WarnMemberSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await getMember(ctx, guild, a.userId);

    try {
      await member.send(`⚠️ **Warning from ${guild.name}**\nReason: ${a.reason}`);
    } catch {
      return err(`Could not send DM to ${member.user.tag}. They may have DMs disabled.`);
    }

    if (a.channelId) {
      try {
        const channel = await ctx.client.channels.fetch(a.channelId);
        if (channel && "send" in channel) {
          await (channel as { send: (msg: string) => Promise<unknown> }).send(
            `⚠️ **Warning**\n**User:** ${member.user.tag} (${member.user.id})\n**Reason:** ${a.reason}`
          );
        }
      } catch {
        // Channel not found or no access — non-fatal
      }
    }

    return ok(`Warned ${member.user.tag}: ${a.reason}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function listBansHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(ListBansSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const bans = await guild.bans.fetch({ limit: a.limit, after: a.after });
    if (bans.size === 0) return ok("No banned users in this server.");
    const lines = bans.map(
      (ban) => `- **${ban.user.tag}** (${ban.user.id}) — ${ban.reason || "No reason"}`
    );
    return ok(`**Banned users (${bans.size}):**\n${lines.join("\n")}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function setNicknameHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(SetNicknameSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await getMember(ctx, guild, a.userId);
    await member.setNickname(a.nickname ?? null, a.reason);
    return ok(`Nickname ${a.nickname ? `set to "${a.nickname}"` : "cleared"} for ${member.user.tag}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}
