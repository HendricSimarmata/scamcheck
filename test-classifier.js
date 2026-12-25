#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) throw new Error("Inline script not found in index.html");

const sandbox = { module: { exports: {} }, console };
vm.createContext(sandbox);
vm.runInContext(match[1], sandbox);
const { analyzeMessage, SAMPLES } = sandbox.module.exports;

const cases = [
  { name: "Prize + OTP scam", text: SAMPLES[0].text, min: 70 },
  { name: "Fake courier fee", text: SAMPLES[1].text, min: 55 },
  { name: "Bank impersonation", text: SAMPLES[2].text, min: 70 },
  { name: "Guaranteed income", text: SAMPLES[3].text, min: 55 },
  { name: "Legit appointment", text: SAMPLES[4].text, max: 17 },
  { name: "Legit delivery update", text: SAMPLES[5].text, max: 17 },
  { name: "Family message", text: SAMPLES[6].text, max: 17 },
  { name: "Suspicious job offer", text: SAMPLES[7].text, min: 40 },
  { name: "Empty message", text: "", max: 0 },
];

let failures = 0;
for (const c of cases) {
  const r = analyzeMessage(c.text);
  const ok = (c.min === undefined || r.score >= c.min) && (c.max === undefined || r.score <= c.max);
  console.log(`${ok ? "PASS" : "FAIL"}  ${c.name}: score=${r.score} verdict="${r.verdict}" signals=[${r.signals.map(s => s.id).join(", ")}]`);
  if (!ok) failures++;
}
console.log(`\n${cases.length - failures}/${cases.length} tests passed`);
process.exit(failures ? 1 : 0);
