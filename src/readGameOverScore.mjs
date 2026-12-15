export function readGameOverScore(event, expectedOrigin, gameWindow) {
  if (!gameWindow || event.origin !== expectedOrigin || event.source !== gameWindow) {
    return null;
  }

  const { type, score } = event.data ?? {};
  if (type !== "GAME_OVER" || !Number.isSafeInteger(score) || score < 0) {
    return null;
  }

  return score;
}
