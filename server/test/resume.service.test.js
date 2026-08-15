import test from "node:test";
import assert from "node:assert/strict";
import { cleanResumeText } from "../src/services/resume.service.js";

test("cleanResumeText normalizes whitespace and joins PDF-hyphenated words", () => {
  const input = "EXPERIENCE\r\nImproved perform-\nance.\n\n\nSKILLS\tReact   Node.js";
  assert.equal(
    cleanResumeText(input),
    "EXPERIENCE\nImproved performance.\n\nSKILLS React Node.js"
  );
});
