export const PERMISSIONS = [
  "client:read",
  "client:create",
  "client:update",
  "client:delete",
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
    "client:read",
    "client:create",
    "client:update",
    "message:read",
    "message:create",
    "message:update",
    "message:delete", // Только свои, далее будет проверка своих сообщений
    "payment:read",
    "payment:create",
    "payment:update",
    "invoice:read",
    "invoice:create",
    "invoice:update",
    "destination:read",
    "destination:create",
    "destination:update",
    "destination:delete",
    "booking:read",
    "booking:create",
    "booking:update",
    "booking:delete",
    "tour:read",
    "tour:create",
    "tour:update",
    "tour:delete",
    "review:create",
    "review:read",
    "user:read",
    "guide:read",
    "guide:update",
    "guide:create",
  ]),
} satisfies Record<Role, ReadonlySet<Permission>>;

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLES_PERMISSIONS[role].has(permission) ?? false;
}
