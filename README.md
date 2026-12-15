# Down88 Unity WebGL to Bubble bridge

I built a Unity WebGL game that hands its final score to the Bubble page hosting it. Unity calls a JavaScript plug-in, and the plug-in sends a `GAME_OVER` message to the host without reloading the game.

The [Unity call](src/PlayerController.excerpt.cs) shows where the game reports the score. [BubbleBridge.jslib](src/BubbleBridge.jslib) preserves the original call and payload, with an explicit Bubble origin in this sample. [readGameOverScore.mjs](src/readGameOverScore.mjs) is a companion receiver example for the host page. It checks the sender's origin, the specific iframe and the score before returning it to the host workflow. A score from the browser is still a client claim.

Run `node --test` from this directory using Node.js 20 or newer. The tests exercise the bridge contract without launching Unity or sending anything to Bubble.

[Open the Down88 campaign](https://yanelisashabane.bubbleapps.io/version-test) · [Wandile Shabane's portfolio](https://wandile-shabane.vercel.app/)
