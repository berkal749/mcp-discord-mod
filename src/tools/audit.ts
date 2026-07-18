import {
  AuditLogEvent,
} from "discord.js";
import {
  ToolContext,
  ToolResponse,
  ok,
  ensureReady,
  parseArgs,
  getGuild,
} from "./types.js";
import { GetAuditLogSchema } from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

const actionTypeMap: Record<string, number> = {
  MemberKick: AuditLogEvent.MemberKick,
  MemberBanAdd: AuditLogEvent.MemberBanAdd,
  MemberBanRemove: AuditLogEvent.MemberBanRemove,
  MemberUpdate: AuditLogEvent.MemberUpdate,
  MemberRoleUpdate: AuditLogEvent.MemberRoleUpdate,
  MemberMove: AuditLogEvent.MemberMove,
  MemberDisconnect: AuditLogEvent.MemberDisconnect,
  MessageDelete: AuditLogEvent.MessageDelete,
  MessageBulkDelete: AuditLogEvent.MessageBulkDelete,
  ChannelCreate: AuditLogEvent.ChannelCreate,
  ChannelUpdate: AuditLogEvent.ChannelUpdate,
  ChannelDelete: AuditLogEvent.ChannelDelete,
  RoleCreate: AuditLogEvent.RoleCreate,
  RoleUpdate: AuditLogEvent.RoleUpdate,
  RoleDelete: AuditLogEvent.RoleDelete,
  GuildUpdate: AuditLogEvent.GuildUpdate,
  EmojiCreate: AuditLogEvent.EmojiCreate,
  EmojiUpdate: AuditLogEvent.EmojiUpdate,
  EmojiDelete: AuditLogEvent.EmojiDelete,
};

export async function getAuditLogHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(GetAuditLogSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const options: Record<string, unknown> = {};
    if (a.limit) options.limit = a.limit;
    if (a.before) options.before = a.before;
    if (a.actionType && actionTypeMap[a.actionType] !== undefined) {
      options.type = actionTypeMap[a.actionType];
    }
    if (a.userId) options.user = a.userId;

    const auditLog = await guild.fetchAuditLogs(options as never);
    const entries = auditLog.entries;

    if (entries.size === 0) return ok("No matching audit log entries found.");

    const lines = entries.map((entry) => {
      const action = AuditLogEvent[entry.action] ?? entry.action;
      const executor = entry.executor?.tag ?? "Unknown";
      const target = entry.target?.toString() ?? "Unknown";
      const reason = entry.reason || "No reason";
      const time = entry.createdAt.toISOString();
      return `- **${action}** by ${executor} → ${target}\n  Reason: ${reason} | Time: ${time}`;
    });

    return ok(`**Audit Log Entries (${entries.size}):**\n${Array.from(lines.values()).join("\n")}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}
