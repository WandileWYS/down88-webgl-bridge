import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { readGameOverScore } from "../src/readGameOverScore.mjs";

const bubbleOrigin = "https://yanelisashabane.bubbleapps.io";
const gameOrigin = "https://game.example.invalid";
const gameWindow = {};

test("Unity sends the score to the Bubble origin", () => {
  const target = {};
  let sent = false;
  const window = { top: { postMessage(payload, origin) {
    sent = true;
    assert.equal(origin, bubbleOrigin);
    assert.equal(payload.type, "GAME_OVER");
    assert.equal(payload.score, 37);
  } } };
  const source = readFileSync(new URL("../src/BubbleBridge.jslib", import.meta.url), "utf8");

  runInNewContext(source, {
    window, LibraryManager: { library: target }, mergeInto: Object.assign
  });
  target.SendScoreToBubble(37);
  assert.equal(sent, true);
});

test("the host accepts zero from the expected iframe", () => {
  const event = { origin: gameOrigin, source: gameWindow, data: { type: "GAME_OVER", score: 0 } };

  assert.equal(readGameOverScore(event, gameOrigin, gameWindow), 0);
});

test("the host rejects another origin, another iframe and invalid scores", () => {
  const valid = { origin: gameOrigin, source: gameWindow, data: { type: "GAME_OVER", score: 37 } };
  const invalid = [
    { ...valid, origin: "https://other.example.invalid" },
    { ...valid, source: {} },
    { ...valid, data: { type: "SCORE_CHANGED", score: 37 } },
    { ...valid, data: { type: "GAME_OVER", score: -1 } },
    { ...valid, data: { type: "GAME_OVER", score: "37" } },
    { ...valid, data: null }
  ];

  for (const event of invalid) {
    assert.equal(readGameOverScore(event, gameOrigin, gameWindow), null);
  }
});
