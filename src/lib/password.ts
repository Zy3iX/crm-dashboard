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
const KEY_LENGTH = 64;
const OPT: ScryptOptions = {
  N: 16384,
  r: 16,
  p: 1,
  maxmem: 64 * 1024 * 1024,
};

export const hashPassword = async (password: string): Promise<string> => {
  const salt = crypto.randomBytes(SALT_LENGTH);
  const key = await scryptAsync(password, salt, KEY_LENGTH, OPT);
  return `${salt.toString("hex")}:${key.toString("hex")}`;
};

export const DUMMY_PASSWORD_HASH = `${crypto.randomBytes(SALT_LENGTH).toString("hex")}:${crypto.randomBytes(KEY_LENGTH).toString("hex")}`;

export const verifyPassword = async (
  password: string,
  storedHash: string,
): Promise<boolean> => {
  const parts = storedHash.split(":");

  if (parts.length !== 2) return false;

  const [saltHEX, keyHEX] = parts;

  if (!saltHEX || !keyHEX) return false;

  const expected = Buffer.from(keyHEX, "hex");
  const salt = Buffer.from(saltHEX, "hex")
  if (expected.length !== KEY_LENGTH || salt.length !== SALT_LENGTH) return false;
  const key = await scryptAsync(
    password,
    salt,
    KEY_LENGTH,
    OPT,
  );
  return timingSafeEqual(key, expected);
};
