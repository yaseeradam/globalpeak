import crypto from "crypto";
import { NextRequest } from "next/server";
import connectToDatabase from "./mongodb";
import User from "@/models/User";

// Retrieve or derive a 32-byte encryption key
const getSessionSecret = () => {
  const secret = process.env.SESSION_SECRET || process.env.ADMIN_PASSCODE || "global-peak-default-session-security-key-2026";
  return crypto.createHash("sha256").update(secret).digest();
};

/**
 * Hash a password using PBKDF2
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const iterations = 10000;
  const keyLength = 64;
  const digest = "sha512";
  const key = crypto.pbkdf2Sync(password, salt, iterations, keyLength, digest).toString("hex");
  return `${salt}:${iterations}:${key}`;
}

/**
 * Verify a password against a PBKDF2 hash
 */
export function verifyPassword(password: string, hash: string): boolean {
  try {
    const parts = hash.split(":");
    if (parts.length !== 3) return false;
    const [salt, iterations, key] = parts;
    const keyLength = 64;
    const digest = "sha512";
    const testKey = crypto.pbkdf2Sync(
      password,
      salt,
      Number(iterations),
      keyLength,
      digest
    ).toString("hex");
    return testKey === key;
  } catch (err) {
    return false;
  }
}

/**
 * Encrypt a session payload to an AES-256-GCM token
 */
export function encryptSession(payload: any): string {
  const key = getSessionSecret();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  
  let encrypted = cipher.update(JSON.stringify(payload), "utf8", "hex");
  encrypted += cipher.final("hex");
  const tag = cipher.getAuthTag().toString("hex");
  
  return `${iv.toString("hex")}:${encrypted}:${tag}`;
}

/**
 * Decrypt an AES-256-GCM token back to the session payload
 */
export function decryptSession(token: string): any | null {
  try {
    const parts = token.split(":");
    if (parts.length !== 3) return null;
    const [ivHex, encryptedHex, tagHex] = parts;
    
    const key = getSessionSecret();
    const iv = Buffer.from(ivHex, "hex");
    const tag = Buffer.from(tagHex, "hex");
    
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    
    let decrypted = decipher.update(encryptedHex, "hex", "utf8");
    decrypted += decipher.final("utf8");
    
    const payload = JSON.parse(decrypted);
    
    // Check if token has expired
    if (payload.exp && Date.now() > payload.exp) {
      return null;
    }
    
    return payload;
  } catch (err) {
    return null;
  }
}

/**
 * Verify if the request contains a valid admin session cookie or header passcode
 */
export async function verifyAdmin(req: NextRequest): Promise<any | null> {
  // 1. Check for session cookie
  const sessionToken = req.cookies.get("session_token")?.value;
  if (sessionToken) {
    const session = decryptSession(sessionToken);
    if (session && session.role === "admin") {
      return session;
    }
  }

  // 2. Fallback to passcode header for legacy/passcode verification
  const passcode = req.headers.get("x-admin-passcode");
  const adminSecret = process.env.ADMIN_PASSCODE;
  if (adminSecret && passcode && passcode === adminSecret) {
    // Return a mock admin user session
    return {
      userId: "legacy_admin",
      email: "admin@globalpeak.com",
      role: "admin",
      name: "Administrator"
    };
  }

  return null;
}

/**
 * Verify if the request contains a valid staff session cookie (admin or counselor)
 */
export async function verifyStaff(req: NextRequest): Promise<any | null> {
  // 1. Check for session cookie
  const sessionToken = req.cookies.get("session_token")?.value;
  if (sessionToken) {
    const session = decryptSession(sessionToken);
    if (session && (session.role === "admin" || session.role === "counselor")) {
      return session;
    }
  }

  // 2. Fallback to passcode header for legacy validation
  const passcode = req.headers.get("x-admin-passcode");
  const adminSecret = process.env.ADMIN_PASSCODE;
  if (adminSecret && passcode && passcode === adminSecret) {
    return {
      userId: "legacy_admin",
      email: "admin@globalpeak.com",
      role: "admin",
      name: "Administrator"
    };
  }

  return null;
}

/**
 * Get currently authenticated user session (admin, counselor, or student)
 */
export async function getSessionUser(req: NextRequest): Promise<any | null> {
  const sessionToken = req.cookies.get("session_token")?.value;
  if (sessionToken) {
    return decryptSession(sessionToken);
  }
  return null;
}

