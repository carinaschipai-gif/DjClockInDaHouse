// 31 book spines around the disc base, one for each day
const BPM = 116;                    // set this to the speed of your song
const books = ["book1.jpg", "book2.jpg", "book3.jpg"];
const ring = document.getElementById("spikes");

const spines = Array.from({ length: 31 }, (_, i) => {
  const s = document.createElement("div");
  s.className = "spine";
  s.style.backgroundImage = `url("${books[i % 3]}")`;
  ring.appendChild(s);
  return s;
});

function draw(ms) {
  const today = new Date().getDate();
  const beats = ms / (60000 / BPM);
  const kick = Math.pow(1 - (beats % 1), 3);      // jumps out, then falls back
  spines.forEach((s, i) => {
    const passed = i < today;
    // how far the tip of the book is from the centre, in pixels
    const reach = passed
      ? 166 + 28 * kick * (0.6 + 0.4 * Math.sin(i * 2.4 + Math.floor(beats) * 1.7))
      : 140 + 5 * Math.sin(ms / 900 + i);
    s.style.transform = `rotate(${i * 360 / 31}deg) translateY(${-reach}px)`;
    s.style.filter = passed ? "none" : "brightness(0.6)";
  });
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
