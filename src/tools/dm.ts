import {
  ToolContext,
  ToolResponse,
  ok,
  ensureReady,
  parseArgs,
} from "./types.js";
import { SendDmSchema } from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

export async function sendDmHandler(args: unknown, ctx: ToolContext): Promise<ToolResponse> {
  const ready = ensureReady(ctx);
  if (ready) return ready;
  const a = parseArgs(SendDmSchema, args);
  try {
    const user = await ctx.client.users.fetch(a.userId);
    const dmChannel = await user.createDM();
    await dmChannel.send(a.message);
    return ok(`DM sent to ${user.tag} (${user.id})`);
  } catch (error) {
    return handleDiscordError(error);
  }
}
