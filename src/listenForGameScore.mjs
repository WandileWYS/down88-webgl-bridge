import { readGameOverScore } from "./readGameOverScore.mjs";

export function listenForGameScore(hostWindow, gameFrame, gameOrigin, onScore) {
  function handleMessage(event) {
    const score = readGameOverScore(event, gameOrigin, gameFrame.contentWindow);
    if (score !== null) {
      onScore(score);
    }
  }

  hostWindow.addEventListener("message", handleMessage);
  return () => hostWindow.removeEventListener("message", handleMessage);
}
