import { describe, test, expect } from "vitest";
import { DUMMY_PASSWORD_HASH, hashPassword, verifyPassword } from "./password";

describe("test password dummy password hash variable", () => {
  test.each([
    ["password", DUMMY_PASSWORD_HASH, false],
    ["random", "", false],
    ["wronghashtype", "string", false],
    ["wrongtype", "aabb:ccdd", false],
    ["emptypasswordhash", "aabb:", false],
    ["emptysalthash", ":ccdd", false],
    ["nohexsymbol", "zzzz:yyyy", false],
    ["nohexsymbolfullhash", `zzzz:zzzz`, false],
    ["", "", false],
    ["toomuchsplittersbuffer", "aabb:ccdd:eeff", false],
    ["emptysplitters", ":::", false],
    ["aaaa", "aaaa", false],
    ["aaaa", "aaaa:bbbb", false],
  ])(
    "await verifyPassword(%s, %s) -> %s",
    async (password, storedHash, expected) => {
      expect(await verifyPassword(password, storedHash)).toBe(expected);
    },
  );

  test("accepts valid password and rejects wrong one", async () => {
    const hash = await hashPassword("password123");
    expect(await verifyPassword("password123", hash)).toBe(true);
    expect(await verifyPassword("password12", hash)).toBe(false);

    const compareHash = await hashPassword("password123");
    expect(compareHash).not.toBe(hash) 
  });
});
