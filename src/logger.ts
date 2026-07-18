type LogLevel = "info" | "error";

function log(message: string, level: LogLevel): void {
  const timestamp = new Date().toISOString();
  process.stderr.write(`[${timestamp}] [${level.toUpperCase()}] ${message}\n`);
}

export function info(message: string): void {
  log(message, "info");
}

export function error(message: string): void {
  log(message, "error");
}
