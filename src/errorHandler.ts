type DiscordErrorCode = number;

function err(text: string): { content: { type: string; text: string }[]; isError: true } {
  return { content: [{ type: "text", text }], isError: true };
}

export function handleDiscordError(error: unknown): { content: { type: string; text: string }[]; isError: true } {
  const e = error as { code?: DiscordErrorCode; message?: string; status?: number };
  const code = e.code ?? e.status;

  if (typeof code === "number") {
    if (code === 40033) {
      return err("This bot requires privileged message content intent. Enable it in the Discord Developer Portal under Bot > Privileged Gateway Intents.");
    }
    if (code === 50001 || code === 10004) {
      return err("The bot is not a member of the target Discord server or lacks required permissions.\nPlease add the bot to the target server using the appropriate OAuth2 invite link.");
    }
    if (code === 50013) {
      return err("The bot lacks the required permissions for this action. Check the bot's role hierarchy and channel permissions.");
    }
    if (code === 50035) {
      return err("Invalid form body or channel type for this action.");
    }
    if (code === 429) {
      return err("Rate limited by Discord. Please wait a moment and try again.");
    }
    if (code === 10007) {
      return err("Unknown member — the user is not in this server.");
    }
    if (code === 10013) {
      return err("Unknown user — no user exists with this ID.");
    }
    if (code === 10011) {
      return err("Unknown role — no role exists with this ID.");
    }
    if (code === 10003) {
      return err("Unknown channel — no channel exists with this ID.");
    }
    if (code === 10009) {
      return err("Unknown message — no message exists with this ID.");
    }
  }

  return err(`Discord API error: ${e.message ?? "Unknown error"}`);
}
