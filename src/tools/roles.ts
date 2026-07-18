import {
  ToolContext,
  ToolResponse,
  ok,
  ensureReady,
  parseArgs,
  getGuild,
  getMember,
  resolvePermissions,
} from "./types.js";
import {
  ListRolesSchema,
  CreateRoleSchema,
  EditRoleSchema,
  DeleteRoleSchema,
  AssignRoleSchema,
  RemoveRoleSchema,
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function listRolesHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(ListRolesSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const roles = guild.roles.cache.sort((a, b) => b.position - a.position);
    const lines = roles.map(
      (r) => `- **${r.name}** (${r.id}) — Color: ${r.hexColor} | Members: ${r.members.size} | Hoist: ${r.hoist}`
    );
    return ok(`**Roles (${roles.size}):**\n${lines.join("\n")}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function createRoleHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(CreateRoleSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const options: Record<string, unknown> = { name: a.name };
    if (a.color) options.color = a.color;
    if (a.hoist !== undefined) options.hoist = a.hoist;
    if (a.mentionable !== undefined) options.mentionable = a.mentionable;
    if (a.permissions?.length) {
      const { allow } = resolvePermissions(a.permissions);
      options.permissions = allow;
    }
    const role = await guild.roles.create(options);
    return ok(`Created role **${role.name}** (${role.id})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function editRoleHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(EditRoleSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const role = await guild.roles.fetch(a.roleId);
    if (!role) return handleDiscordError({ code: 10011 });
    const options: Record<string, unknown> = {};
    if (a.name) options.name = a.name;
    if (a.color) options.color = a.color;
    if (a.hoist !== undefined) options.hoist = a.hoist;
    if (a.mentionable !== undefined) options.mentionable = a.mentionable;
    if (a.permissions?.length) {
      const { allow } = resolvePermissions(a.permissions);
      options.permissions = allow;
    }
    await role.edit(options);
    if (a.position !== undefined) await role.setPosition(a.position);
    return ok(`Edited role **${role.name}** (${role.id})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function deleteRoleHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(DeleteRoleSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const role = await guild.roles.fetch(a.roleId);
    if (!role) return handleDiscordError({ code: 10011 });
    const name = role.name;
    await role.delete(a.reason);
    return ok(`Deleted role **${name}** (${a.roleId})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function assignRoleHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(AssignRoleSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await getMember(ctx, guild, a.userId);
    await member.roles.add(a.roleId);
    const role = await guild.roles.fetch(a.roleId);
    return ok(`Assigned role **${role?.name ?? a.roleId}** to ${member.user.tag}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function removeRoleHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(RemoveRoleSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const member = await getMember(ctx, guild, a.userId);
    await member.roles.remove(a.roleId, a.reason);
    const role = await guild.roles.fetch(a.roleId);
    return ok(`Removed role **${role?.name ?? a.roleId}** from ${member.user.tag}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}
