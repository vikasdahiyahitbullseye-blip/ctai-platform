// Simple sliding-window limits kept in the database (table RateLimitEvent), so they hold across every app server
// without a separate cache service. Used to slow down password guessing and upload floods.
import "server-only";
import { headers } from "next/headers";
import { prisma } from "./db";

const DAY = 24 * 3600 * 1000;

/** The caller's IP address as the reverse proxy / load balancer reports it. */
export function clientIp(req?: Request, h?: Headers) {
  const hs = req?.headers ?? h;
  const fwd = hs?.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || hs?.get("x-real-ip") || "unknown";
}
export async function requestIp() {
  return clientIp(undefined, await headers());
}

async function count(key: string, windowSec: number) {
  return prisma.rateLimitEvent.count({ where: { key, createdAt: { gt: new Date(Date.now() - windowSec * 1000) } } });
}

async function record(...keys: string[]) {
  await prisma.rateLimitEvent.createMany({ data: keys.map((key) => ({ key })) });
  // Now and then, forget events older than a day.
  if (Math.random() < 0.02) await prisma.rateLimitEvent.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - DAY) } } });
}

/** Counts this request; false once `limit` requests were made under `key` in the last `windowSec` seconds. */
export async function allowRequest(key: string, limit: number, windowSec: number) {
  if ((await count(key, windowSec)) >= limit) return false;
  await record(key);
  return true;
}

// Sign-in: at most 10 wrong passwords for one username, and 30 from one IP address (a school's shared connection
// counts as one address, hence the higher figure), in 15 minutes.
const LOGIN_WINDOW = 15 * 60;
export const LOGIN_LIMITS = { user: 10, ip: 30 };
const loginKeys = (username: string, ip: string) => ({ user: `login-user:${username}`, ip: `login-ip:${ip}` });

export async function loginBlocked(username: string, ip: string) {
  const k = loginKeys(username, ip);
  return (await count(k.user, LOGIN_WINDOW)) >= LOGIN_LIMITS.user || (await count(k.ip, LOGIN_WINDOW)) >= LOGIN_LIMITS.ip;
}
export async function loginFailed(username: string, ip: string) {
  const k = loginKeys(username, ip);
  await record(k.user, k.ip);
}
export async function loginSucceeded(username: string) {
  await prisma.rateLimitEvent.deleteMany({ where: { key: `login-user:${username}` } });
}
