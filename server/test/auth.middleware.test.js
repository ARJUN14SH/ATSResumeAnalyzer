import test from "node:test";
import assert from "node:assert/strict";
import { requireAdmin } from "../src/middleware/auth.js";

test("requireAdmin rejects authenticated candidates", () => {
  const req = { user: { role: "candidate" } };
  const response = { statusCode: 200, body: null };
  const res = {
    status(code) { response.statusCode = code; return this; },
    json(body) { response.body = body; return this; }
  };
  let called = false;

  requireAdmin(req, res, () => { called = true; });

  assert.equal(called, false);
  assert.equal(response.statusCode, 403);
  assert.equal(response.body.message, "Admin access required");
});

test("requireAdmin allows administrators", () => {
  let called = false;
  requireAdmin({ user: { role: "admin" } }, {}, () => { called = true; });
  assert.equal(called, true);
});
