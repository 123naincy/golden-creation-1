import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const componentSource = readFileSync(new URL("../src/components/AnnouncementBar.jsx", import.meta.url), "utf8");
const appSource = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const cssSource = readFileSync(new URL("../src/index.css", import.meta.url), "utf8");

test("the store announcement is one fixed bottom ribbon", () => {
  assert.match(componentSource, /ORDERS UP TO ₹999/);
  assert.match(componentSource, /₹1,000–₹3,000/);
  assert.match(componentSource, /₹3,001 ONWARDS/);
  assert.equal((appSource.match(/<AnnouncementBar \/>/g) || []).length, 1);
  assert.match(cssSource, /position:\s*fixed/);
  assert.match(cssSource, /background:\s*#1b332f/);
  assert.match(cssSource, /color:\s*#e7cb81/);
  assert.match(cssSource, /@keyframes announcement-scroll/);
  assert.match(cssSource, /translateX\(-50%\)/);
  assert.match(cssSource, /prefers-reduced-motion:\s*reduce/);
  assert.equal(componentSource.includes("setInterval"), false);
  assert.equal(cssSource.includes("setInterval"), false);
});
