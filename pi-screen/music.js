// Put your own playlist here: the part after "list=" in its YouTube link
const PLAYLIST = "PLU94rco57Zez6fASIKZHOQJCOvcT5ALuP";

const api = document.createElement("script");
api.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(api);

function onYouTubeIframeAPIReady() {
  new YT.Player("player", {
    width: 200,
    height: 200,
    playerVars: { listType: "playlist", list: PLAYLIST, autoplay: 1 },
    events: {
      onReady: (e) => {
        e.target.setShuffle(true);
        e.target.setLoop(true);
        e.target.playVideoAt(0);
        // if the browser blocks autoplay, one tap starts the music
        document.addEventListener("click", () => e.target.playVideo(), { once: true });
      },
      onStateChange: (e) => {
        const title = e.target.getVideoData().title;
        if (title) document.getElementById("now").textContent = title;
      }
    }
  });
}
