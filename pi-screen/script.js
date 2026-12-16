const cd = document.getElementById("cd");
const tower = document.getElementById("tower");
let busy = false;

// 23 shelves: one disc for every hour already gone today
for (let i = 0; i < 23; i++) {
  const shelf = document.createElement("div");
  shelf.className = "shelf";
  tower.appendChild(shelf);
}

function fill(count) {
  [...tower.children].forEach((s, i) => s.classList.toggle("full", i >= 23 - count));
}
fill(new Date().getHours());

async function changeCd() {
  if (busy) return;
  busy = true;

  // lowest empty shelf (when the tower is full, empty it first)
  let empty = [...tower.querySelectorAll(".shelf:not(.full)")];
  if (!empty.length) {
    tower.querySelectorAll(".shelf").forEach(s => s.classList.remove("full"));
    empty = [...tower.children];
  }
  const shelf = empty[empty.length - 1];

  // distance from the record to that shelf
  cd.classList.remove("play");
  const a = cd.getBoundingClientRect();
  const b = shelf.getBoundingClientRect();
  const x = (b.left + b.width / 2) - (a.left + a.width / 2);
  const y = (b.top + b.height / 2) - (a.top + a.height / 2);

  const away = cd.animate([
    { transform: "none" },
    { transform: `translate(${x}px, ${y}px) scale(0.4)`, offset: 0.75 },
    { transform: `translate(${x}px, ${y}px) scale(0.38, 0.03)` }   // tips flat
  ], { duration: 2000, easing: "ease-in-out", fill: "forwards" });
  await away.finished;

  shelf.classList.add("full");
  cd.classList.add("play");     // the new disc drops down and spins
  away.cancel();
  busy = false;
}

function waitForNextHour() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(now.getHours() + 1, 0, 0, 0);
  setTimeout(async () => {
    await changeCd();
    fill(new Date().getHours());   // empties the shelf at midnight
    waitForNextHour();
  }, next - now);
}

tower.addEventListener("click", changeCd);   // tap the tower to test
cd.classList.add("play");                    // first disc when the page opens
waitForNextHour();
