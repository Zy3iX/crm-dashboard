export const PERMISSIONS = [
  "client:read",
  "client:create",
  "client:update",
  "client:delete",
  "client:reassign",
  "client:takeover",
  "client:manage",
  "user:read",
  "user:create",
  "user:update",
  "user:delete",
  "booking:read",
  "booking:create",
  "booking:update",
  "booking:delete",
  "destination:read",
  "destination:create",
  "destination:update",
  "destination:delete",
  "guide:read",
  "guide:create",
  "guide:update",
  "guide:delete",
  "review:read",
  "review:create",
  "review:update",
  "review:delete",
  "tour:read",
  "tour:create",
  "tour:update",
  "tour:delete",
  "payment:read",
  "payment:create",
  "payment:update",
  "payment:delete",
  "message:read",
  "message:create",
  "message:update",
  "message:delete",
  "invoice:read",
  "invoice:create",
  "invoice:update",
  "invoice:delete",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const ROLES = ["admin", "manager"] as const;

export type Role = (typeof ROLES)[number];

export const ROLES_PERMISSIONS = {
  admin: new Set<Permission>(PERMISSIONS),
  manager: new Set<Permission>([
    "booking:read",
    "booking:create",
    "booking:update",
    "booking:delete", //
    "message:read",
    "message:create",
    "message:update",
    "message:delete", // Только свои, далее будет проверка своих сообщений
    "destination:read",
    "destination:create",
    "destination:update",
    "destination:delete", //
    "tour:read",
    "tour:create",
    "tour:update",
    "tour:delete", //
    "payment:read",
    "payment:create",
    "payment:update",
    "invoice:read",
    "invoice:create",
    "invoice:update",
    "client:read",
    "client:create",
    "client:update",
    "client:reassign",
    "client:takeover",
    "user:read",
    "guide:read",
    "guide:update",
    "guide:create",
    "review:create",
    "review:read",
  ]),
} satisfies Record<Role, ReadonlySet<Permission>>;

export function hasPermission(role: Role, permission: Permission): boolean {
  if (!Object.hasOwn(ROLES_PERMISSIONS, role)) return false;

  return ROLES_PERMISSIONS[role].has(permission);
}
