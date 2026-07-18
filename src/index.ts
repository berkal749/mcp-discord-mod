import { Client, GatewayIntentBits } from "discord.js";
import { DiscordModMCPServer } from "./server.js";
import * as logger from "./logger.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const server = new DiscordModMCPServer(client);

async function shutdown(signal: string): Promise<void> {
  logger.info(`Received ${signal}, shutting down...`);
  try {
    await server.stop();
  } catch {}
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("close", () => shutdown("close"));

process.stdin.on("close", () => shutdown("stdin close"));

process.on("uncaughtException", (error) => {
  logger.error(`Uncaught exception: ${error.message}`);
});

// Auto-login if DISCORD_TOKEN is set
const token = process.env.DISCORD_TOKEN;
if (token) {
  logger.info("DISCORD_TOKEN found, logging in...");
  client.login(token).catch((error) => {
    logger.error(`Login failed: ${error.message}`);
    process.exit(1);
  });
} else {
  logger.info("No DISCORD_TOKEN set. Use the discord_mod_login tool to connect.");
}

await server.start();

// Force exit after 3 seconds as a backstop
setTimeout(() => {
  logger.error("Forced exit timeout reached");
  process.exit(1);
}, 3000).unref();
