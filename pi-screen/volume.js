// 12 red bars under the disc, one per month. Months gone by glow dim,
// the current month glows bright, and a wave runs left to right across them.
const bars = [...document.querySelectorAll("#volume .vbar")];

function drawVolume(ms) {
  const t = ms / 1000;
  const month = new Date().getMonth();          // 0 = January
  bars.forEach((bar, i) => {
    bar.classList.toggle("past", i < month);
    bar.classList.toggle("current", i === month);

    // two travelling waves added together, so the motion looks less mechanical
    const wave = 0.6 * Math.sin(t * 3 - i * 0.7) + 0.4 * Math.sin(t * 5.3 - i * 1.3);
    const height = 0.2 + 0.35 * (0.5 + 0.5 * wave);    // stays between 20% and 55%
    bar.style.transform = `scaleY(${height.toFixed(3)})`;
  });
  requestAnimationFrame(drawVolume);
}
requestAnimationFrame(drawVolume);
