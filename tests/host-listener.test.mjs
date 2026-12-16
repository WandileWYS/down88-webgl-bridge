import assert from "node:assert/strict";
import { test } from "node:test";
import { listenForGameScore } from "../src/listenForGameScore.mjs";

const gameOrigin = "https://game.example.invalid";

test("the host forwards valid scores until the listener is removed", () => {
  const host = new EventTarget();
  const game = { contentWindow: {} };
  const scores = [];
  const stopListening = listenForGameScore(host, game, gameOrigin, score => scores.push(score));

  function send(score, source = game.contentWindow) {
    host.dispatchEvent(Object.assign(new Event("message"), {
      origin: gameOrigin,
      source,
      data: { type: "GAME_OVER", score }
    }));
  }

  send(10, {});
  send(1.5);
  send(Number.MAX_SAFE_INTEGER + 1);
  send(0);
  send(42);
  stopListening();
  send(99);

  assert.deepEqual(scores, [0, 42]);
});
