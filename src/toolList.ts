export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export const toolList: ToolDefinition[] = [
  {
    name: "discord_mod_kick_member",
    description: "Kick a member from a Discord server. The member can rejoin with an invite.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user to kick" },
        reason: { type: "string", description: "Reason for the kick (shown in audit log)" },
      },
      required: ["guildId", "userId"],
    },
  },
  {
    name: "discord_mod_ban_member",
    description: "Ban a member from a Discord server. Optionally deletes their recent messages.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user to ban" },
        reason: { type: "string", description: "Reason for the ban" },
        deleteMessageSeconds: { type: "number", description: "Seconds of messages to delete (0-604800, i.e. 0-7 days)" },
      },
      required: ["guildId", "userId"],
    },
  },
  {
    name: "discord_mod_unban_member",
    description: "Unban a user from a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user to unban" },
        reason: { type: "string", description: "Reason for the unban" },
      },
      required: ["guildId", "userId"],
    },
  },
  {
    name: "discord_mod_timeout_member",
    description: "Timeout (server mute) a member for a specified duration. Use durationSeconds=0 to clear a timeout.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user to timeout" },
        durationSeconds: { type: "number", description: "Duration in seconds (0 to clear, max 2419200 = 28 days)" },
        reason: { type: "string", description: "Reason for the timeout" },
      },
      required: ["guildId", "userId", "durationSeconds"],
    },
  },
  {
    name: "discord_mod_warn_member",
    description: "Warn a member by sending them a DM with the warning reason. Optionally logs to a mod channel.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user to warn" },
        reason: { type: "string", description: "Warning reason" },
        channelId: { type: "string", description: "Optional mod log channel ID to post the warning" },
      },
      required: ["guildId", "userId", "reason"],
    },
  },
  {
    name: "discord_mod_list_bans",
    description: "Lists all banned users in a Discord server with their reasons.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        limit: { type: "number", description: "Max bans to return (1-1000, default 1000)" },
        after: { type: "string", description: "User ID to paginate after" },
      },
      required: ["guildId"],
    },
  },
  {
    name: "discord_mod_set_nickname",
    description: "Sets or clears a member's nickname in a server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the member" },
        nickname: { type: "string", description: "New nickname (null to clear)" },
        reason: { type: "string", description: "Reason for the change" },
      },
      required: ["guildId", "userId"],
    },
  },
  {
    name: "discord_mod_list_roles",
    description: "Lists all roles in a Discord server with their properties.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
      },
      required: ["guildId"],
    },
  },
  {
    name: "discord_mod_create_role",
    description: "Creates a new role in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        name: { type: "string", description: "Role name" },
        color: { type: "string", description: "Hex color string (e.g. '#FF0000') or color name" },
        hoist: { type: "boolean", description: "Whether the role should be displayed separately in the sidebar" },
        mentionable: { type: "boolean", description: "Whether the role can be mentioned by anyone" },
        permissions: { type: "array", items: { type: "string" }, description: "Array of permission flag names (e.g. ['SendMessages', 'ViewChannel'])" },
      },
      required: ["guildId", "name"],
    },
  },
  {
    name: "discord_mod_edit_role",
    description: "Edits an existing role in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        roleId: { type: "string", description: "The ID of the role to edit" },
        name: { type: "string", description: "New name for the role" },
        color: { type: "string", description: "New hex color" },
        hoist: { type: "boolean", description: "Whether the role should be displayed separately" },
        mentionable: { type: "boolean", description: "Whether the role can be mentioned" },
        position: { type: "number", description: "New position in the role hierarchy" },
        permissions: { type: "array", items: { type: "string" }, description: "Array of permission flag names" },
      },
      required: ["guildId", "roleId"],
    },
  },
  {
    name: "discord_mod_delete_role",
    description: "Deletes a role from a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        roleId: { type: "string", description: "The ID of the role to delete" },
        reason: { type: "string", description: "Reason for deletion" },
      },
      required: ["guildId", "roleId"],
    },
  },
  {
    name: "discord_mod_assign_role",
    description: "Assigns a role to a member in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user" },
        roleId: { type: "string", description: "The ID of the role to assign" },
      },
      required: ["guildId", "userId", "roleId"],
    },
  },
  {
    name: "discord_mod_remove_role",
    description: "Removes a role from a member in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user" },
        roleId: { type: "string", description: "The ID of the role to remove" },
        reason: { type: "string", description: "Reason for the removal" },
      },
      required: ["guildId", "userId", "roleId"],
    },
  },
  {
    name: "discord_mod_create_category",
    description: "Creates a new category in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        name: { type: "string", description: "Category name" },
        position: { type: "number", description: "Position in the channel list" },
      },
      required: ["guildId", "name"],
    },
  },
  {
    name: "discord_mod_create_channel",
    description: "Creates a new text or voice channel in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        channelName: { type: "string", description: "Channel name" },
        topic: { type: "string", description: "Channel topic (text channels only)" },
        categoryId: { type: "string", description: "Parent category ID" },
      },
      required: ["guildId", "channelName"],
    },
  },
  {
    name: "discord_mod_delete_channel",
    description: "Deletes a Discord channel.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel to delete" },
        reason: { type: "string", description: "Reason for deletion" },
      },
      required: ["channelId"],
    },
  },
  {
    name: "discord_mod_edit_channel",
    description: "Edits a Discord channel's name, topic, parent category, position, or slowmode.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        name: { type: "string", description: "New name" },
        topic: { type: "string", description: "New topic" },
        parentId: { type: "string", description: "New parent category ID" },
        position: { type: "number", description: "New position" },
        rateLimitPerUser: { type: "number", description: "Slowmode in seconds (0-21600, 0 to disable)" },
      },
      required: ["channelId"],
    },
  },
  {
    name: "discord_mod_set_permissions",
    description: "Sets permission overrides for a role or user on a channel or category.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "Channel or category ID" },
        roleId: { type: "string", description: "Role or user ID to set permissions for" },
        allow: { type: "array", items: { type: "string" }, description: "Permission flags to allow (e.g. ['ViewChannel', 'SendMessages'])" },
        deny: { type: "array", items: { type: "string" }, description: "Permission flags to deny" },
        reason: { type: "string", description: "Reason for the change" },
      },
      required: ["channelId", "roleId"],
    },
  },
  {
    name: "discord_mod_remove_permissions",
    description: "Removes all permission overrides for a role or user on a channel or category.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "Channel or category ID" },
        roleId: { type: "string", description: "Role or user ID to remove overrides for" },
        reason: { type: "string", description: "Reason for the removal" },
      },
      required: ["channelId", "roleId"],
    },
  },
  {
    name: "discord_mod_list_members",
    description: "Lists members in a Discord server with their roles.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        limit: { type: "number", description: "Maximum number of members to return (default 100, max 1000)" },
        after: { type: "string", description: "User ID to paginate after" },
      },
      required: ["guildId"],
    },
  },
  {
    name: "discord_mod_get_member",
    description: "Gets detailed information about a specific member in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        userId: { type: "string", description: "The ID of the user" },
      },
      required: ["guildId", "userId"],
    },
  },
  {
    name: "discord_mod_list_servers",
    description: "Lists all Discord servers the bot is a member of.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "discord_mod_get_server_info",
    description: "Retrieves detailed information about a Discord server including channels and member count.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
      },
      required: ["guildId"],
    },
  },
  {
    name: "discord_mod_get_audit_log",
    description: "Fetches the audit log for a server. Shows who did what, when, and why.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the server" },
        actionType: { type: "string", description: "Filter by action type (e.g. MemberKick, MemberBanAdd, MessageDelete)" },
        userId: { type: "string", description: "Filter by executor user ID" },
        limit: { type: "number", description: "Max entries to return (1-100, default 50)" },
        before: { type: "string", description: "Entry ID to paginate before" },
      },
      required: ["guildId"],
    },
  },
  {
    name: "discord_mod_send_dm",
    description: "Sends a direct message to a user by their user ID. Automatically creates a DM channel if one doesn't exist.",
    inputSchema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "The ID of the user to send a DM to" },
        message: { type: "string", description: "The message content to send" },
      },
      required: ["userId", "message"],
    },
  },
  {
    name: "discord_mod_purge_messages",
    description: "Purges messages from a channel with filters (by user, content, attachments). Scans and bulk-deletes matching messages.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel to purge from" },
        limit: { type: "number", description: "Max messages to scan (1-1000, default 100)" },
        authorId: { type: "string", description: "Only delete messages from this user ID" },
        contains: { type: "string", description: "Only delete messages containing this text" },
        hasAttachment: { type: "boolean", description: "Only delete messages with attachments" },
        before: { type: "string", description: "Snowflake ID: only delete messages before this" },
        after: { type: "string", description: "Snowflake ID: only delete messages after this" },
      },
      required: ["channelId"],
    },
  },
  {
    name: "discord_mod_bulk_delete_messages",
    description: "Bulk deletes up to 100 messages in a channel. Messages must be less than 14 days old.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        messageIds: { type: "array", items: { type: "string" }, description: "Array of message IDs to delete (1-100)" },
        reason: { type: "string", description: "Reason for the deletion" },
      },
      required: ["channelId", "messageIds"],
    },
  },
  {
    name: "discord_mod_pin_message",
    description: "Pins a message in a channel.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        messageId: { type: "string", description: "The ID of the message to pin" },
      },
      required: ["channelId", "messageId"],
    },
  },
  {
    name: "discord_mod_unpin_message",
    description: "Unpins a message from a channel.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        messageId: { type: "string", description: "The ID of the message to unpin" },
      },
      required: ["channelId", "messageId"],
    },
  },
];
