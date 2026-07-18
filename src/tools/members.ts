import {
  ToolContext,
  ToolResponse,
  ok,
  ensureReady,
  parseArgs,
  getGuild,
} from "./types.js";
import { ListMembersSchema, GetMemberSchema } from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function listMembersHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(ListMembersSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const members = await guild.members.list({ limit: a.limit ?? 100, after: a.after });
    const lines = members.map(
      (m) => `- **${m.user.tag}** (${m.user.id}) — Roles: ${m.roles.cache.filter((r) => r.id !== guild.id).map((r) => r.name).join(", ") || "None"}`
    );
    return ok(`**Members (${members.size}):**\n${lines.join("\n")}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function getMemberHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(GetMemberSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await guild.members.fetch(a.userId);
    const roles = member.roles.cache
      .filter((r) => r.id !== guild.id)
      .sort((a, b) => b.position - a.position)
      .map((r) => r.name);
    const info = [
      `**User:** ${member.user.tag} (${member.user.id})`,
      `**Nickname:** ${member.nickname || "None"}`,
      `**Joined:** ${member.joinedAt?.toISOString() || "Unknown"}`,
      `**Account Created:** ${member.user.createdAt.toISOString()}`,
      `**Roles:** ${roles.join(", ") || "None"}`,
      `**Avatar:** ${member.user.displayAvatarURL()}`,
      `**Top Role:** ${member.roles.hoist?.name || "None"}`,
      `**Is Bot:** ${member.user.bot}`,
    ].join("\n");
    return ok(info);
  } catch (error) {
    return handleDiscordError(error);
  }
}
