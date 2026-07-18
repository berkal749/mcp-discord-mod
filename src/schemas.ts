import { z } from "zod";

export const LoginSchema = z.object({
  token: z.string().optional(),
});

export const KickMemberSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional(),
});

export const BanMemberSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional(),
  deleteMessageSeconds: z.number().min(0).max(604800).optional(),
});

export const UnbanMemberSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional(),
});

export const TimeoutMemberSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  durationSeconds: z.number().min(0).max(2419200),
  reason: z.string().optional(),
});

export const WarnMemberSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string(),
  channelId: z.string().optional(),
});

export const ListBansSchema = z.object({
  guildId: z.string(),
  limit: z.number().min(1).max(1000).optional(),
  after: z.string().optional(),
});

export const SetNicknameSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  nickname: z.string().nullable().optional(),
  reason: z.string().optional(),
});

export const ListRolesSchema = z.object({
  guildId: z.string(),
});

export const CreateRoleSchema = z.object({
  guildId: z.string(),
  name: z.string(),
  color: z.string().optional(),
  hoist: z.boolean().optional(),
  mentionable: z.boolean().optional(),
  permissions: z.array(z.string()).optional(),
});

export const EditRoleSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  name: z.string().optional(),
  color: z.string().optional(),
  hoist: z.boolean().optional(),
  mentionable: z.boolean().optional(),
  position: z.number().optional(),
  permissions: z.array(z.string()).optional(),
});

export const DeleteRoleSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  reason: z.string().optional(),
});

export const AssignRoleSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  roleId: z.string(),
});

export const RemoveRoleSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  roleId: z.string(),
  reason: z.string().optional(),
});

export const CreateCategorySchema = z.object({
  guildId: z.string(),
  name: z.string(),
  position: z.number().optional(),
});

export const CreateTextChannelSchema = z.object({
  guildId: z.string(),
  channelName: z.string(),
  topic: z.string().optional(),
  categoryId: z.string().optional(),
});

export const CreateVoiceChannelSchema = z.object({
  guildId: z.string(),
  channelName: z.string(),
  categoryId: z.string().optional(),
  userLimit: z.number().min(0).max(99).optional(),
});

export const DeleteChannelSchema = z.object({
  channelId: z.string(),
  reason: z.string().optional(),
});

export const EditChannelSchema = z.object({
  channelId: z.string(),
  name: z.string().optional(),
  topic: z.string().optional(),
  parentId: z.string().optional(),
  position: z.number().optional(),
  rateLimitPerUser: z.number().min(0).max(21600).optional(),
});

export const SetChannelPermissionsSchema = z.object({
  channelId: z.string(),
  roleId: z.string(),
  allow: z.array(z.string()).optional(),
  deny: z.array(z.string()).optional(),
  reason: z.string().optional(),
});

export const RemoveChannelPermissionsSchema = z.object({
  channelId: z.string(),
  roleId: z.string(),
  reason: z.string().optional(),
});

export const ListMembersSchema = z.object({
  guildId: z.string(),
  limit: z.number().min(1).max(1000).optional(),
  after: z.string().optional(),
});

export const GetMemberSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
});

export const ListServersSchema = z.object({});

export const GetServerInfoSchema = z.object({
  guildId: z.string(),
});

export const GetAuditLogSchema = z.object({
  guildId: z.string(),
  actionType: z.string().optional(),
  userId: z.string().optional(),
  limit: z.number().min(1).max(100).optional(),
  before: z.string().optional(),
});

export const SendDmSchema = z.object({
  userId: z.string(),
  message: z.string(),
});

export const PurgeMessagesSchema = z.object({
  channelId: z.string(),
  limit: z.number().min(1).max(1000).optional(),
  authorId: z.string().optional(),
  contains: z.string().optional(),
  hasAttachment: z.boolean().optional(),
  before: z.string().optional(),
  after: z.string().optional(),
});

export const BulkDeleteMessagesSchema = z.object({
  channelId: z.string(),
  messageIds: z.array(z.string()).min(1).max(100),
  reason: z.string().optional(),
});

export const PinMessageSchema = z.object({
  channelId: z.string(),
  messageId: z.string(),
});

export const UnpinMessageSchema = z.object({
  channelId: z.string(),
  messageId: z.string(),
});
