import { Client } from "discord.js";
import { ToolResponse, ToolContext, createToolContext } from "./types.js";
import { loginHandler } from "./login.js";
import {
  kickMemberHandler,
  banMemberHandler,
  unbanMemberHandler,
  timeoutMemberHandler,
  warnMemberHandler,
  listBansHandler,
  setNicknameHandler,
} from "./moderation.js";
import {
  listRolesHandler,
  createRoleHandler,
  editRoleHandler,
  deleteRoleHandler,
  assignRoleHandler,
  removeRoleHandler,
} from "./roles.js";
import {
  createCategoryHandler,
  createTextChannelHandler,
  createVoiceChannelHandler,
  deleteChannelHandler,
  editChannelHandler,
  setChannelPermissionsHandler,
  removeChannelPermissionsHandler,
} from "./channels.js";
import { listMembersHandler, getMemberHandler } from "./members.js";
import { listServersHandler, getServerInfoHandler } from "./server.js";
import { getAuditLogHandler } from "./audit.js";
import { sendDmHandler } from "./dm.js";
import {
  purgeMessagesHandler,
  bulkDeleteMessagesHandler,
  pinMessageHandler,
  unpinMessageHandler,
} from "./messages.js";

export { createToolContext };

export const toolHandlers: Record<string, (args: unknown, context: ToolContext) => Promise<ToolResponse>> = {
  discord_mod_login: loginHandler,
  discord_mod_kick_member: kickMemberHandler,
  discord_mod_ban_member: banMemberHandler,
  discord_mod_unban_member: unbanMemberHandler,
  discord_mod_timeout_member: timeoutMemberHandler,
  discord_mod_warn_member: warnMemberHandler,
  discord_mod_list_bans: listBansHandler,
  discord_mod_set_nickname: setNicknameHandler,
  discord_mod_list_roles: listRolesHandler,
  discord_mod_create_role: createRoleHandler,
  discord_mod_edit_role: editRoleHandler,
  discord_mod_delete_role: deleteRoleHandler,
  discord_mod_assign_role: assignRoleHandler,
  discord_mod_remove_role: removeRoleHandler,
  discord_mod_create_category: createCategoryHandler,
  discord_mod_create_channel: createTextChannelHandler,
  discord_mod_delete_channel: deleteChannelHandler,
  discord_mod_edit_channel: editChannelHandler,
  discord_mod_set_permissions: setChannelPermissionsHandler,
  discord_mod_remove_permissions: removeChannelPermissionsHandler,
  discord_mod_list_members: listMembersHandler,
  discord_mod_get_member: getMemberHandler,
  discord_mod_list_servers: listServersHandler,
  discord_mod_get_server_info: getServerInfoHandler,
  discord_mod_get_audit_log: getAuditLogHandler,
  discord_mod_send_dm: sendDmHandler,
  discord_mod_purge_messages: purgeMessagesHandler,
  discord_mod_bulk_delete_messages: bulkDeleteMessagesHandler,
  discord_mod_pin_message: pinMessageHandler,
  discord_mod_unpin_message: unpinMessageHandler,
};
