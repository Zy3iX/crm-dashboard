import { expect, test, describe } from "vitest";
import { hasPermission, Role } from "./permissions";

const FORBIDDEN_KEYS = new Set([
  "__proto__",
  "prototype",
  "constructor",
  "polluted",
  undefined,
  null,
]);

describe("hasPermissions", () => {
  test("Check basic admin permissions", () => {
    expect(hasPermission("admin", "booking:delete")).toBe(true);
    expect(hasPermission("admin", "user:delete")).toBe(true);
    expect(hasPermission("admin", "client:delete")).toBe(true);
    expect(hasPermission("admin", "guide:delete")).toBe(true);
    expect(hasPermission("admin", "destination:delete")).toBe(true);
    expect(hasPermission("admin", "tour:delete")).toBe(true);
    expect(hasPermission("admin", "review:delete")).toBe(true);
    expect(hasPermission("admin", "message:delete")).toBe(true);
  });

  test("Check basic manager permissions", () => {
    expect(hasPermission("manager", "booking:delete")).toBe(true);
    expect(hasPermission("manager", "user:delete")).toBe(false);
    expect(hasPermission("manager", "client:delete")).toBe(false);
    expect(hasPermission("manager", "guide:delete")).toBe(false);
    expect(hasPermission("manager", "destination:delete")).toBe(true);
    expect(hasPermission("manager", "tour:delete")).toBe(true);
    expect(hasPermission("manager", "review:delete")).toBe(false);
    expect(hasPermission("manager", "message:delete")).toBe(true);
  });

  test("Check for garbage roles", () => {
    FORBIDDEN_KEYS.forEach((key) => {
      return expect(hasPermission(key as unknown as Role, "user:delete")).toBe(
        false,
      );
    });
  });
});
