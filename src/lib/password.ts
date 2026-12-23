import crypto, {
  scrypt,
  BinaryLike,
  ScryptOptions,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt) as (
  password: BinaryLike,
  salt: BinaryLike,
  keylen: number,
  options?: ScryptOptions,
) => Promise<Buffer>;

const SALT_LENGTH = 16;
const KEY_LEN = 64;
const OPT: ScryptOptions = {
  N: 16384,
  r: 16,
  p: 1,
  maxmem: 64 * 1024 * 1024,
};

export const hashPassword = async (password: string): Promise<string> => {
  const salt = crypto.randomBytes(SALT_LENGTH);
  const key = await scryptAsync(password, salt, KEY_LEN, OPT);
  return `${salt.toString("hex")}:${key.toString("hex")}`;
};

export const DUMMY_PASSWORD_HASH = `${crypto.randomBytes(SALT_LENGTH).toString("hex")}:${crypto.randomBytes(KEY_LEN).toString("hex")}`;

export const verifyPassword = async (
  password: string,
  storedHash: string,
): Promise<boolean> => {
  const parts = storedHash.split(":");

  if (parts.length !== 2) return false;

  const [saltHEX, keyHEX] = parts;

  if (!saltHEX || !keyHEX) return false;

  const expected = Buffer.from(keyHEX, "hex");
  const key = await scryptAsync(
    password,
    Buffer.from(saltHEX, "hex"),
    KEY_LEN,
    OPT,
  );
  if (expected.length !== key.length) return false;
  return timingSafeEqual(key, expected);
};
