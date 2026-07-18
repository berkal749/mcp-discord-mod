import {
  TextChannel,
} from "discord.js";
import {
  ToolContext,
  ToolResponse,
  ok,
  err,
  ensureReady,
  parseArgs,
} from "./types.js";
import {
  PurgeMessagesSchema,
  BulkDeleteMessagesSchema,
  PinMessageSchema,
  UnpinMessageSchema,
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function purgeMessagesHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(PurgeMessagesSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("messages" in channel)) {
      return err("Channel not found or is not a text channel.");
    }
    const textChannel = channel as TextChannel;
    const limit = a.limit ?? 100;

    let fetched = await textChannel.messages.fetch({ limit, before: a.before, after: a.after });
    let messages = Array.from(fetched.values());

    if (a.authorId) messages = messages.filter((m) => m.author.id === a.authorId);
    if (a.contains) messages = messages.filter((m) => m.content.includes(a.contains!));
    if (a.hasAttachment) messages = messages.filter((m) => m.attachments.size > 0);

    const now = Date.now();
    const fourteenDays = 14 * 24 * 60 * 60 * 1000;
    messages = messages.filter((m) => now - m.createdTimestamp < fourteenDays);

    if (messages.length === 0) return ok("No matching messages found to delete.");

    const deleted = await textChannel.bulkDelete(messages, true);
    return ok(`Deleted ${deleted.size} messages from ${textChannel.name}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function bulkDeleteMessagesHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(BulkDeleteMessagesSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("messages" in channel)) {
      return err("Channel not found or is not a text channel.");
    }
    const textChannel = channel as TextChannel;
    const deleted = await textChannel.bulkDelete(a.messageIds, true);
    return ok(`Deleted ${deleted.size} messages from ${textChannel.name}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function pinMessageHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(PinMessageSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("messages" in channel)) {
      return err("Channel not found or is not a text channel.");
    }
    const textChannel = channel as TextChannel;
    const message = await textChannel.messages.fetch(a.messageId);
    await message.pin();
    return ok(`Pinned message ${a.messageId} in ${textChannel.name}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export async function unpinnerMessageHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(UnpinMessageSchema, args);
  try {
    const channel = await ctx.client.channels.fetch(a.channelId);
    if (!channel || !("messages" in channel)) {
      return err("Channel not found or is not a text channel.");
    }
    const textChannel = channel as TextChannel;
    const message = await textChannel.messages.fetch(a.messageId);
    await message.unpin();
    return ok(`Unpinned message ${a.messageId} from ${textChannel.name}`);
  } catch (error) {
    return handleDiscordError(error);
  }
}

export { unpinnerMessageHandler as unpinMessageHandler };
