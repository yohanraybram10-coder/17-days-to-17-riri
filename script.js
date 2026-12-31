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
  { date: "2026-12-31", title: "A little beginning", message: "Day one, Riri! I wanted this countdown to feel like a little collection of moments made just for you, not just a number getting smaller. So here is the first reminder: you deserve to feel celebrated in the big moments and in the ordinary ones too. I hope this tiny surprise gives you a smile today. \u2661" },
  { date: "2027-01-01", title: "A fresh chapter", message: "A brand-new year is beginning, and I hope it brings you fresh chances, kind people, unexpected happiness and plenty of reasons to feel proud of yourself. You do not need to have everything figured out today. Take each day as it comes, keep your hopes close, and remember that I will always be cheering you on. Happy New Year, Riri!" },
  { date: "2027-01-02", title: "The little things", message: "I keep thinking about how the smallest moments can become the ones we remember most. A random conversation, a silly joke, a little update about the day or a laugh that arrives when we least expect it can make an ordinary day feel different. Those little pieces are part of our story, and I treasure them more than you might realise." },
  { date: "2027-01-03", title: "Your laugh", message: "Today's note is dedicated to your laugh. I hope you never run out of reasons to laugh freely, enjoy the moment and be your wonderfully genuine self. Even on busy days, I hope something unexpectedly funny finds its way to you. The world can feel serious sometimes, so please keep a little room for silliness and joy." },
  { date: "2027-01-04", title: "A tiny appreciation note", message: "There are so many little things that make you unmistakably you: the way you express yourself, the things that make you curious, your humour and the details you probably do not even notice about yourself. You never have to become a different person to deserve appreciation. I hope you keep being yourself, because that is already something worth celebrating." },
  { date: "2027-01-05", title: "Keep dreaming", message: "I hope you keep making plans that excite you, exploring interests that make you curious and giving yourself permission to try things you have never tried before. Some dreams take time, and some paths change along the way, but every experience can teach you something. I will be cheering for your small steps just as much as your big achievements." },
  { date: "2027-01-06", title: "Halfway to the surprise", message: "We are six days into this little countdown, and I hope each note feels like another small reminder that you matter. You deserve patience when things are difficult, encouragement when you are trying something new and people who celebrate your wins without making you feel you have to earn their kindness. I hope today is gentle and full of good moments." },
  { date: "2027-01-07", title: "A favourite kind of chaos", message: "I hope today has at least one wonderfully random moment: a joke that makes no sense to anyone else, a conversation that takes an unexpected turn or a little adventure in the middle of an ordinary day. Not every memory needs a grand plan. Sometimes the unplanned, slightly chaotic moments become the stories we end up telling again and again." },
  { date: "2027-01-08", title: "A wish for you", message: "My wish for you today is that you feel confident enough to try, calm enough to pause when you need to and supported by people who see the good in you. I hope new things feel exciting rather than frightening, and that you give yourself credit for every bit of progress. You are allowed to learn as you go." },
  { date: "2027-01-09", title: "Our first chapter", message: "One date that will always stand out to me is 6 February 2025, because that is where our story began. It is lovely to think that a single day can become the starting point for so many conversations, laughs and memories. I am grateful for the chapters we have already shared, and I hope we keep adding kind, happy pages to the story." },
  { date: "2027-01-10", title: "A little reminder", message: "Please remember that you do not have to be perfect, have every answer or move at anyone else's pace. You are allowed to take your time, change your mind, learn from things and celebrate progress that other people might not even notice. I hope you speak to yourself with the same patience and kindness that you deserve from everyone around you." },
  { date: "2027-01-11", title: "Five days closer", message: "The birthday is getting closer, and I hope the excitement is starting to feel real! But here is a reminder that you deserve to feel special long before a birthday arrives and long after the decorations are put away. I hope the ordinary days ahead bring their own little reasons to smile, and that you never forget how appreciated you are." },
  { date: "2027-01-12", title: "Keep that sparkle", message: "Keep your curiosity, your humour, your ideas and all the little quirks that make your point of view your own. The things that make you different are not things you need to hide. I hope you keep discovering what you love, asking questions, trying new things and finding people who make it easy to be completely yourself." },
  { date: "2027-01-13", title: "A pocket-sized cheer", message: "Whatever this week brings, I hope you remember that one difficult moment does not define you or decide how the rest of your story will go. Take things one step at a time, give yourself a little breathing room and notice how far you have already come. I am proud of you for continuing to learn, grow and keep going." },
  { date: "2027-01-14", title: "Almost there", message: "Only a little longer until your day, Riri! I hope you make room for the things you enjoy, the people who make you feel comfortable and the little treats that make a day brighter. You do not need a perfect plan for a perfect memory. I hope the next couple of days are filled with anticipation, laughter and lovely surprises." },
  { date: "2027-01-15", title: "The eve of 17", message: "Tomorrow is your seventeenth birthday. Before the big day arrives, I want you to know how happy I am to celebrate you. I hope you go to sleep remembering that there are so many possibilities waiting in this next chapter. Whatever the year brings, I hope you meet it with courage, curiosity, kindness and plenty of reasons to smile." },
  { date: "2027-01-16", title: "Happy 17th, Riri!", message: "It's finally your day! Happy 17th birthday, Riri! I hope today is filled with warmth, laughter, thoughtful surprises and people who make you feel truly celebrated. May this new chapter bring discoveries, confidence, wonderful memories and dreams that slowly become real. Thank you for being part of my story. I am wishing you the happiest birthday, today and always. With lots of love, Your Yoyo \u2661" },
];

function indiaDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

// The grand finale becomes visible at midnight on 16 January 2027 in India.
function updateFinaleLock() {
  const unlocked = indiaDateKey() >= "2027-01-16";
  $("finale").hidden = !unlocked;
}
updateFinaleLock();
setInterval(updateFinaleLock, 15000);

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

// Official YouTube playlist. Playback begins only after the visitor taps Music.
// YouTube controls remain visible; playback and ads are subject to YouTube/browser policies.
const musicButton = $("musicToggle");
const musicPlayer = $("musicPlayer");
const playlistIds = ["vGJTaP6anOU", "lp-EO5I60KA", "2Vv-BfVoq4g", "450p7goxZqg"];
let musicIsOn = false;

function stopPlaylist() {
  musicPlayer.replaceChildren();
  musicPlayer.hidden = true;
  musicIsOn = false;
  musicButton.innerHTML = "♫ <span>Music off</span>";
  musicButton.setAttribute("aria-pressed", "false");
}

function startPlaylist() {
  if (musicIsOn) return;
  const player = document.createElement("iframe");
  const firstVideo = playlistIds[0];
  const playlist = playlistIds.join(",");
  player.title = "Riri's birthday playlist";
  player.width = "320";
  player.height = "180";
  player.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allowFullscreen = true;
  player.src = `https://www.youtube-nocookie.com/embed/${firstVideo}?autoplay=1&controls=1&rel=0&playsinline=1&playlist=${encodeURIComponent(playlist)}`;
  musicPlayer.replaceChildren(player);
  musicPlayer.hidden = false;
  musicIsOn = true;
  musicButton.innerHTML = "♫ <span>Music on · close player</span>";
  musicButton.setAttribute("aria-pressed", "true");
}

musicButton.addEventListener("click", () => {
  if (musicIsOn) stopPlaylist();
  else startPlaylist();
});

// The entrance tap also starts the playlist, satisfying browser gesture rules.
$("home").querySelector(".primary-button").addEventListener("click", startPlaylist);
