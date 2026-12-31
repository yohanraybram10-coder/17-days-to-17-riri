const birthday = new Date("2027-01-16T00:00:00+05:30");
const $ = (id) => document.getElementById(id);

function updateCountdown() {
  const now = new Date();
  let diff = birthday.getTime() - now.getTime();
  if (diff <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";
    $("countdownNote").textContent = "Today is your day, Riri. Happy 17th birthday! ♡";
    return;
  }
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

$("letterButton").addEventListener("click", () => {
  const content = $("letterContent");
  const opening = content.hidden;
  content.hidden = !opening;
  $("letterButton").setAttribute("aria-expanded", String(opening));
  $("letterButton").querySelector(".envelope-label").textContent = opening ? "YOUR LETTER IS OPEN" : "OPEN WHEN YOU'RE READY";
  if (opening) content.scrollIntoView({behavior:"smooth", block:"center"});
});

const reasons = [
  "Your kindness","Your sense of humour","The way you care","Your lovely little quirks",
  "Your determination","Your thoughtful side","Your laugh","Your imagination",
  "Your honesty","Your warmth","Your curiosity","Your silly moments",
  "Your strength","Your unique perspective","Your generous heart","Your bright spirit",
  "Simply being you"
];
const grid = $("reasonGrid");
reasons.forEach((reason, index) => {
  const card = document.createElement("button");
  card.className = "reason-card";
  card.type = "button";
  card.innerHTML = `${String(index + 1).padStart(2,"0")}<span>Tap to reveal</span>`;
  card.addEventListener("click", () => {
    card.innerHTML = `${String(index + 1).padStart(2,"0")}<span>${reason}</span>`;
    card.disabled = true;
  });
  grid.appendChild(card);
});

document.querySelectorAll(".secret").forEach(button => {
  button.addEventListener("click", () => {
    $("secretMessage").textContent = button.dataset.message;
  });
});

// Music starts only after a visitor chooses to turn it on.
// Add your own licensed music.mp3 file and uncomment the audio source in index.html.
const audio = $("backgroundMusic");
$("musicToggle").addEventListener("click", async () => {
  const button = $("musicToggle");
  if (audio.paused) {
    try {
      await audio.play();
      button.innerHTML = "♫ <span>Music on</span>";
      button.setAttribute("aria-pressed", "true");
    } catch {
      button.innerHTML = "♫ <span>Add music.mp3 first</span>";
    }
  } else {
    audio.pause();
    button.innerHTML = "♫ <span>Music off</span>";
    button.setAttribute("aria-pressed", "false");
  }
});
