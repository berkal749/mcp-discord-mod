import {
  ChannelType,
  GuildChannelType,
} from "discord.js";
import {
  ToolContext,
  ToolResponse,
  ok,
  ensureReady,
  parseArgs,
  getGuild,
  resolvePermissions,
} from "./types.js";
import {
  CreateCategorySchema,
  CreateTextChannelSchema,
  CreateVoiceChannelSchema,
  DeleteChannelSchema,
  EditChannelSchema,
  SetChannelPermissionsSchema,
  RemoveChannelPermissionsSchema,
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function createCategoryHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(CreateCategorySchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const channel = await guild.channels.create({ type: ChannelType.GuildCategory, name: a.name, position: a.position } as never);
    return ok(`Created category **${channel.name}** (${channel.id})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function createTextChannelHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(CreateTextChannelSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const channel = await guild.channels.create({
      type: ChannelType.GuildText,
      name: a.channelName,
      topic: a.topic,
      parent: a.categoryId,
    } as never);
    return ok(`Created text channel **#${channel.name}** (${channel.id})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function createVoiceChannelHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(CreateVoiceChannelSchema, args);
  try {
    const guild = await getGuild(ctx, a.guildId);
    const channel = await guild.channels.create({
      type: ChannelType.GuildVoice,
      name: a.channelName,
      parent: a.categoryId,
      userLimit: a.userLimit,
    } as never);
    return ok(`Created voice channel **${channel.name}** (${channel.id})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function deleteChannelHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(DeleteChannelSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel) return handleDiscordError({ code: 10003 });
    const channelName = ("name" in channel) ? channel.name : a.channelId;
    await channel.delete(a.reason);
    return ok(`Deleted channel **${channelName}** (${a.channelId})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function editChannelHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(EditChannelSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("edit" in channel)) return handleDiscordError({ code: 10003 });
    const options: Record<string, unknown> = {};
    if (a.name) options.name = a.name;
    if (a.topic !== undefined) options.topic = a.topic;
    if (a.parentId !== undefined) options.parent = a.parentId;
    if (a.position !== undefined) options.position = a.position;
    if (a.rateLimitPerUser !== undefined) options.rateLimitPerUser = a.rateLimitPerUser;
    await (channel as { edit: (o: Record<string, unknown>) => Promise<unknown> }).edit(options);
    return ok(`Edited channel (${a.channelId})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function setChannelPermissionsHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(SetChannelPermissionsSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("permissionOverwrites" in channel)) return handleDiscordError({ code: 10003 });
    const { allow, deny } = resolvePermissions(a.allow, a.deny);
    await (channel as { permissionOverwrites: { edit: (id: string, o: Record<string, unknown>) => Promise<unknown> } }).permissionOverwrites.edit(a.roleId, { allow, deny });
    return ok(`Updated permissions for ${a.roleId} on channel ${a.channelId}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function removeChannelPermissionsHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(RemoveChannelPermissionsSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("permissionOverwrites" in channel)) return handleDiscordError({ code: 10003 });
    await (channel as { permissionOverwrites: { delete: (id: string) => Promise<unknown> } }).permissionOverwrites.delete(a.roleId);
    return ok(`Removed permission overrides for ${a.roleId} on channel ${a.channelId}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}
