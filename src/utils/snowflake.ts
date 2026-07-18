export function dateToSnowflake(date: Date): string {
  const discordEpoch = 1420070400000n;
  const timestamp = BigInt(date.getTime()) - discordEpoch;
  return (timestamp << 22n).toString();
}

export function isSnowflake(value: string): boolean {
  return /^\d{17,20}$/.test(value);
}

export function resolveSnowflakeOrDate(input: string): string {
  if (isSnowflake(input)) return input;
  try {
    const date = new Date(input);
    if (!isNaN(date.getTime())) return dateToSnowflake(date);
  } catch {}
  return input;
}
