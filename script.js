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

// One note unlocks per calendar day in India (Asia/Kolkata).
// This is a date-based surprise feature, not secure access control.
const dailyNotes = [
  { date: "2026-12-31", title: "A little beginning", message: "Day one of your birthday countdown. I hope this little corner of the internet makes you feel celebrated already. Here's to the lovely days ahead, Riri. ♡" },
  { date: "2027-01-01", title: "A fresh chapter", message: "A new year, and a new page in the story we're cheering you on through. May this year bring you kind people, happy surprises and moments you wish could last a little longer." },
  { date: "2027-01-02", title: "The little things", message: "It's often the smallest things that become the best memories: a random conversation, a shared laugh, or a silly moment that only makes sense to us. I treasure those little things." },
  { date: "2027-01-03", title: "Your laugh", message: "A reminder for today: never underestimate how much joy your laugh can bring into an ordinary day. Keep laughing loudly and being wonderfully you." },
  { date: "2027-01-04", title: "A tiny appreciation note", message: "I appreciate the way you bring your own sparkle into the things you do. You don't have to be anyone else to be special. Being Riri is already pretty wonderful." },
  { date: "2027-01-05", title: "Keep dreaming", message: "I hope you keep making big plans, trying new things and believing in the possibilities ahead. I'll be cheering for every little step and every big achievement." },
  { date: "2027-01-06", title: "Halfway to the surprise", message: "Six days into our countdown! Here's a little reminder that you deserve kindness, patience, encouragement and all the good things life has to offer." },
  { date: "2027-01-07", title: "A favourite kind of chaos", message: "May today include a little fun, a little silliness and at least one reason to smile for no particular reason. Life is better with moments that don't need to be perfect." },
  { date: "2027-01-08", title: "A wish for you", message: "I wish you confidence when things feel new, calm when days get busy, and people around you who remind you how capable and valued you are." },
  { date: "2027-01-09", title: "Our first chapter", message: "6 February 2025 will always be a meaningful date in my calendar. It's the day our story began, and I'm grateful for the memories that have followed." },
  { date: "2027-01-10", title: "A little reminder", message: "You are allowed to take your time, learn as you go and celebrate progress in every size. I hope you give yourself the same kindness you so freely deserve." },
  { date: "2027-01-11", title: "Five days closer", message: "The big day is getting closer! I hope the excitement is growing, because you deserve to feel special—not just on your birthday, but on all the ordinary days too." },
  { date: "2027-01-12", title: "Keep that sparkle", message: "Keep your curiosity, your humour and all those little quirks that make you who you are. The world needs more people who are unapologetically themselves." },
  { date: "2027-01-13", title: "A pocket-sized cheer", message: "Whatever this week brings, I hope you remember that one tricky day never defines the whole story. Take a breath, keep going and be proud of how far you've come." },
  { date: "2027-01-14", title: "Almost there", message: "Two more sleeps until your day! I hope you make room for the things you love, the people who make you happy and a few wonderfully unexpected moments." },
  { date: "2027-01-15", title: "The eve of 17", message: "Tomorrow is your day, Riri. I hope you go to sleep knowing that your life is full of possibilities and that this next chapter can be filled with beautiful things." },
  { date: "2027-01-16", title: "Happy 17th, Riri!", message: "It's finally here! Happy 17th birthday! May this chapter be full of discovery, laughter, courage, good memories and dreams that slowly become real. Thank you for being you. With lots of love, Your Yoyo ♡" }
];

function indiaDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function renderDailyNotes() {
  const today = indiaDateKey();
  const grid = $("dailyGrid");
  const unlockedCount = dailyNotes.filter(note => note.date <= today).length;
  $("dailyStatus").textContent = unlockedCount === 0
    ? "Your first note unlocks on 31 December 2026. ♡"
    : `${unlockedCount} of 17 notes unlocked · ${17 - unlockedCount} still waiting to surprise you.`;

  dailyNotes.forEach((note, index) => {
    const unlocked = note.date <= today;
    const card = document.createElement("article");
    card.className = `daily-card${unlocked ? " is-unlocked" : " is-locked"}`;
    const dateLabel = new Date(`${note.date}T12:00:00+05:30`).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata", day: "numeric", month: "short"
    });
    const heading = document.createElement("h3");
    heading.textContent = `Day ${index + 1}`;
    const date = document.createElement("p");
    date.className = "daily-date";
    date.textContent = dateLabel;
    const title = document.createElement("p");
    title.className = "daily-title";
    title.textContent = unlocked ? note.title : "A surprise is waiting";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "daily-open";
    button.disabled = !unlocked;
    button.textContent = unlocked ? "Open today's note" : "Locked · opens on its day";
    const message = document.createElement("p");
    message.className = "daily-message";
    message.hidden = true;
    message.textContent = note.message;
    button.addEventListener("click", () => {
      const opening = message.hidden;
      message.hidden = !opening;
      button.textContent = opening ? "Close note" : "Open today's note";
    });
    card.append(heading, date, title, button, message);
    grid.appendChild(card);
  });
}
renderDailyNotes();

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
