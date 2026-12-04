/* ============================================================
   ✎ EDIT ME — semua teks, kode, foto, dan lagu ada di file ini.
   Kamu tidak perlu menyentuh file lain untuk personalisasi.
   ============================================================ */
window.SITE = {
  // Kode 4 digit (tanggal ultah: 05 Desember → 0512)
  passcode: "0512",
  hint: "hint: the day your story began (ddmm)",

  toName: "Vis",          // nama yang diberi hadiah
  fromName: "Vluv",       // nama kamu

  // Foto halaman awal (kode): assets/img/photos/lock.jpg (diatur di index.html)
  // 3 foto di album "Memories" (taruh file di assets/img/photos/)
  photos: [
    { src: "assets/img/photos/photo-1.jpg", caption: "little ordinary days ♡",
      note: "Some days become memories before we even notice. I hope we keep finding the kind of ordinary days we'll want to remember.",
      date: "date to add" },
    { src: "assets/img/photos/photo-2.png", caption: "laughing until it hurts",
      note: "Your laugh is my favorite sound. Never let anyone make it smaller.",
      date: "date to add" },
    { src: "assets/img/photos/photo-3.jpg", caption: "more of this, please",
      note: "If I could pause one moment and live in it a little longer, it would be one like this.",
      date: "date to add" }
  ],

  // Playlist (taruh mp3 di assets/audio/ — kalau file belum ada, player tetap jalan sebagai simulasi)
  songs: [
    { title: "Blessing(Anugerah)",         artist: "BLESSING",  duration: 184, src: "assets/audio/01-blessing-cover.mp3" },
    { title: "Best Friend",   artist: "Laufey",       duration: 165, src: "assets/audio/02-best-friend-cover.mp3" },
    { title: "Glue Song",     artist: "beabadoobee",  duration: 135, src: "assets/audio/03-glue-song-cover.mp3" },
    { title: "Sweet Nothing", artist: "Taylor Swift", duration: 188, src: "assets/audio/04-sweet-nothing-cover.mp3" },
    { title: "Count on Me",   artist: "Bruno Mars",   duration: 197, src: "assets/audio/05-count-on-me-cover.mp3" }
  ],

  // 3 surat
  letters: [
    { id: "now",  label: "open now", title: "open now",
      body: ["Today is a little reminder that the world is softer, brighter, and a lot more lovely with you in it.",
             "You don't have to earn being celebrated. You already mean so much. Happy birthday, my favorite human."] },
    { id: "miss", label: "open when you miss me", title: "open when you miss me",
      body: ["Distance is only the space between two places, not between us.",
             "Put on a song that feels like home, make something warm, and imagine me sitting beside you. I'm still cheering for you, always."] },
    { id: "sad",  label: "open when you're sad", title: "open when you're sad",
      body: ["You don't have to be sunshine every day to be deeply loved.",
             "Rest your heart here for a while. Take the day one tiny step at a time. Even on the heavy days, you are never too much, and never alone."] }
  ],
  letterSignoff: "always in your corner,",

  // 20 bintang di toples (satu pesan per bintang)
  stars: [
    "You make ordinary days feel like little adventures.",
    "Your kindness is quieter than most, and it matters more than you know.",
    "Somewhere, someone is thinking of you and smiling.",
    "You are allowed to take up space.",
    "I'm proud of you, even on the days you don't feel proud of yourself.",
    "Your heart is one of my favorite places.",
    "Rest is not laziness. Rest is how flowers grow.",
    "You are doing better than you think.",
    "Your laugh could fix a bad day.",
    "You are someone's favorite person. Yes, really.",
    "It's okay to start again tomorrow.",
    "The way you care is a kind of magic.",
    "You don't have to be perfect to be wonderful.",
    "Good things are already on their way to you.",
    "Being your friend is one of my favorite things.",
    "You've survived every hard day so far. That's strength.",
    "Your dreams are worth chasing, slowly or quickly.",
    "You light up rooms without even trying.",
    "Drink some water, take a breath, you've got this.",
    "Happy birthday. I'm so glad you exist."
  ],

  // Character sheet
  profile: {
    photo: "assets/img/vis-avatar.jpg",   // foto di Character Sheet (rasio 1:1 paling pas)
    title: "Forever Bestie, Lvl. ??",   // ✎ ganti
    birthday: "05 December",
    zodiac: "Sagittarius ♐",
    favorites: "iced coffee, soft playlists, cozy blankets, late-night talks",
    loved: ["handwritten notes", "flowers", "late-night calls", "thoughtful surprises"],
    liked: ["snacks", "stickers", "mini photo prints", "cute stationery"]
  },

  // Layar akhir
  bloomTitle: "bloom where you are, Vis.",
  bloomLines: "May this new year be gentle, bright, and full of things that make you smile.\nSelamat ulang tahun ya Vis! udah lama banget kita ga ngobrol dan ngumpul bareng kayak dulu. Kangen banget deh, semoga nanti ada kesempatan ya. Pokoknya aku selalu doain yg terbaik buat kamu. Sehat selalu dan bahagia selalu <3"
  
};
