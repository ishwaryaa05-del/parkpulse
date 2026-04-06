import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const USERS_FILE = path.join(__dirname, "..", "data", "users.json");

function ensureDataDir() {
  const dir = path.dirname(USERS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]", "utf-8");
}

function readUsers() {
  ensureDataDir();
  return JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
}

function writeUsers(users) {
  ensureDataDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
}

function generateToken() {
  return crypto.randomBytes(48).toString("hex");
}

export class AuthService {
  async signUp(email, password, name) {
    const users = readUsers();
    if (users.find((u) => u.email === email)) {
      throw new Error("User already exists");
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const hashedPassword = hashPassword(password, salt);
    const userId = crypto.randomUUID();

    const user = {
      userId,
      email,
      name,
      salt,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };

    users.push(user);
    writeUsers(users);

    return { userId, email, name };
  }

  async login(email, password) {
    const users = readUsers();
    const user = users.find((u) => u.email === email);
    if (!user) throw new Error("Invalid email or password");

    const hashedPassword = hashPassword(password, user.salt);
    if (hashedPassword !== user.password) throw new Error("Invalid email or password");

    const token = generateToken();
    const accessToken = generateToken();

    return {
      token,
      accessToken,
      user: { userId: user.userId, email: user.email, name: user.name },
    };
  }

  async getUserProfile(userId) {
    const users = readUsers();
    const user = users.find((u) => u.userId === userId);
    if (!user) return null;
    return { userId: user.userId, email: user.email, name: user.name };
  }

  async logout() {
    return { message: "User logged out successfully" };
  }
}
