// Excerpts from the original controller. The rest of the Unity scene stays with the game.
using System.Runtime.InteropServices;

partial class PlayerController
{
    [DllImport("__Internal")]
    private static extern void SendScoreToBubble(int score);

    private void ReportRunEnd()
    {
        int score = Mathf.Abs(Mathf.FloorToInt(transform.position.y));

#if UNITY_WEBGL && !UNITY_EDITOR
        SendScoreToBubble(score);
#endif
    }
}
