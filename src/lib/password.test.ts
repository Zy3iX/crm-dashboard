import { describe, test, expect } from "vitest";
import { DUMMY_PASSWORD_HASH, verifyPassword } from "./password";
import { randomBytes } from "crypto";

describe("test password dummy password hash variable", () => {
  test("verify password function with dummy password hash has to be false", async () => {
    expect(await verifyPassword("password", DUMMY_PASSWORD_HASH)).toBe(false);
  });

  test("verify password function with wrong hash has to be false", async () => {
    expect(await verifyPassword("random", "")).toBe(false);
    expect(await verifyPassword("wronghashtype", "string")).toBe(false);
    expect(
      await verifyPassword(
        "wrongbytes",
        `${randomBytes(4).toString("hex")}:${randomBytes(4).toString("hex")}`,
      ),
    ).toBe(false);
    expect(
      await verifyPassword(
        "wrongtype",
        "aabb:ccdd",
      ),
    ).toBe(false);
    expect(
      await verifyPassword("emptypasswordhash", `aabb:`),
    ).toBe(false);
    expect(await verifyPassword("emptysalthash", ":ccdd")).toBe(
      false,
    );
    expect(
      await verifyPassword("nohexsymbol", "zzzz:yyyy"),
    ).toBe(false);
    expect(
      await verifyPassword(
        "nohexsymbolfullhash",
        `${Buffer.from("zzzz", "hex")}:${Buffer.from("zzzz", "hex")}`,
      ),
    ).toBe(false);
    expect(await verifyPassword("", "")).toBe(false);
    expect(
      await verifyPassword(
        "toomuchsplittersbuffer",
        `${Buffer.from("zzzz", "hex")}:${Buffer.from("zzzz", "hex")}:${Buffer.from("zzzz", "hex")}`,
      ),
    ).toBe(false);
    expect(
      await verifyPassword(
        "toomuchsplittershash",
        `${randomBytes(16)}:${randomBytes(16)}:${randomBytes(16)}`,
      ),
    ).toBe(false);
  });
});
