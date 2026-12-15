mergeInto(LibraryManager.library, {
  SendScoreToBubble: function (finalScore) {
    window.top.postMessage(
      { type: "GAME_OVER", score: finalScore },
      "https://yanelisashabane.bubbleapps.io"
    );
  }
});
