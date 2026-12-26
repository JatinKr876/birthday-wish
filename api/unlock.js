import { ENCRYPTED_VAULT } from './_vault.js';
import { decryptVault } from './_crypto.js';

// Unlocks strictly on server clock: 2 January 2027, 00:00:00 IST (+05:30)
const UNLOCK_AT_MS = new Date('2027-01-02T00:00:00+05:30').getTime();

// Simple in-memory per-IP rate limiting for failed attempts
const ATTEMPT_WINDOW_MS = 5 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 12;
const failedAttempts = new Map();

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const record = failedAttempts.get(ip);
  if (!record) return false;
  if (now - record.windowStart > ATTEMPT_WINDOW_MS) {
    failedAttempts.delete(ip);
    return false;
  }
  return record.count >= MAX_FAILED_ATTEMPTS;
}

function recordFailure(ip) {
  const now = Date.now();
  const record = failedAttempts.get(ip);
  if (!record || now - record.windowStart > ATTEMPT_WINDOW_MS) {
    failedAttempts.set(ip, { count: 1, windowStart: now });
  } else {
    record.count += 1;
  }
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  try {
    return JSON.parse(raw || '{}');
  } catch {
    return {};
  }
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, reason: 'method_not_allowed' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return sendJson(res, 429, {
      ok: false,
      reason: 'rate_limited',
      message: 'Bahut zyada galat tries ho gaye Didi 😂 5 minute baad try karo!',
    });
  }

  const body = await readJsonBody(req);
  const password = typeof body?.password === 'string' ? body.password.trim() : '';

  if (!password) {
    return sendJson(res, 400, {
      ok: false,
      reason: 'missing_password',
      message: 'Pehle secret password enter karo, Didi! 🤭',
    });
  }

  const decrypted = decryptVault(ENCRYPTED_VAULT, password);

  if (!decrypted) {
    recordFailure(ip);
    // Small delay to deter automated guessing
    await new Promise((r) => setTimeout(r, 450));
    return sendJson(res, 401, {
      ok: false,
      reason: 'wrong_password',
      message: 'Oops! Galat password Didi 😂 Hint dhyan se padho!',
    });
  }

  // Clear failures on right password
  failedAttempts.delete(ip);

  // Enforce 2 January server-side! Client clock cannot bypass this.
  const serverNowMs = Date.now();
  if (serverNowMs < UNLOCK_AT_MS) {
    return sendJson(res, 200, {
      ok: false,
      reason: 'date_locked',
      remainingMs: UNLOCK_AT_MS - serverNowMs,
      unlockAtMs: UNLOCK_AT_MS,
    });
  }

  return sendJson(res, 200, {
    ok: true,
    vault: decrypted,
  });
}
