/* ============================================================
   config.js — EVERYTHING personal lives in this one file.
   Change a value, save, refresh. No other file needs editing.

   Placeholders you can use inside any text:
     {from}      sender name          {to}        receiver name
     {nickname}  pet name             {NICKNAME}  pet name in CAPS
   ============================================================ */

const CONFIG = {
  from: "Yasir",
  to: "my love",      // no name for the receiver: a pet name is used instead
  nickname: "love",

  // Browser tab title
  pageTitle: "For my {nickname} 💗",

  // "blush" (soft pink)  |  "picnic" (red gingham)
  // Tip: preview the other theme without editing by adding ?theme=picnic to the URL.
  theme: "blush",

  // Order of screens. Delete a line to remove a screen, or reorder them freely.
  screens: [
    "intro",
    "forgive-yes-no",
    "forgiveness-meter",
    "heart-puzzle",
    "surprise-gate",
    "you-are-my",
    "balloons",
    "note",
    "gifts",
    "little-surprises",
    "playlist",
    "certificate",
    "finale",
  ],

  /* ---------- Mascot ----------
     Leave a mood empty ("") to use the built-in kitten.
     Or point it at your own image / GIF, e.g. "assets/stickers/shy.gif". */
  stickers: {
    shy: "",
    heart: "",
    sulk: "",
    cry: "",
    cheeky: "",
    wave: "",
    flower: "",
  },

  /* ---------- Photos (Gift 1) ---------- */
  photos: {
    polaroids: [
      { src: "assets/photos/us-12.jpg", caption: "memories with you" },
      { src: "assets/photos/us-09.jpg", caption: "us, in frames" },
      { src: "assets/photos/us-03.jpg", caption: "my favourite day" },
      { src: "assets/photos/us-07.jpg", caption: "always us" },
    ],
    // Two photo-booth strips, 4 photos each
    strips: [
      [
        "assets/photos/us-01.jpg",
        "assets/photos/us-02.jpg",
        "assets/photos/us-04.jpg",
        "assets/photos/us-06.jpg",
      ],
      [
        "assets/photos/us-10.jpg",
        "assets/photos/us-14.jpg",
        "assets/photos/us-13.jpg",
        "assets/photos/us-11.jpg",
      ],
    ],
  },

  /* ---------- Little Surprises carousel ---------- */
  surprises: [
    { image: "assets/photos/us-05.jpg", caption: "flowers, because you deserve them 🌷" },
    { image: "assets/photos/us-08.jpg", caption: "one coffee date, my treat ☕" },
    { image: "assets/photos/us-11.jpg", caption: "unlimited hugs, redeem anytime 🤗" },
  ],

  /* ---------- Songs ----------
     Each song needs ONE source:
       • spotifyId: the code after "/track/" in a Spotify share link
         (plays through Spotify's embedded player: the full song if they are logged in
         to Spotify in that browser, otherwise a preview)
       • src: an mp3 you put in assets/music/, e.g. "assets/music/our-song.mp3"
       • youtubeId: the part after "v=" in a YouTube link (plays inside Gift 2 only)
     Add more songs by copying the block. */
  songs: [
    {
      title: "Inaam",
      artist: "Jasleen Royal ft. Badshah",
      cover: "assets/photos/cover-inaam.jpg",
      spotifyId: "",
      src: "assets/music/Inaam - Jasleen Royal Ft. Badshah  Ansh Chahal  Offical Lyrcial Video.mp3",
      youtubeId: "",
    },
  ],

  /* ---------- Every on-screen text ---------- */
  texts: {
    common: {
      next: "Next →",
      back: "← Back",
      continue: "CONTINUE →",
      goBack: "← Go back",
      yes: "YES",
      no: "NO",
      mascotSign: "thank you",
      noSong: "No music file yet. Add one in config.js 🎵",
      spotifyWait: "Spotify is still loading. Try again in a moment 🎵",
    },

    intro: {
      label: "FOR MY {NICKNAME} ✦",
      pre: "I'm so",
      tag: "so so so",
      big: "SORRY",
      copy: "I know I upset you, and a sorry over text felt too small. So I made you this tiny website instead, to steal at least one smile from you 💗",
      button: "Come in →",
    },

    forgive: {
      question: "Will you forgive me? 🥺",
      // Shown one by one, each time NO is tapped
      noReplies: [
        "Okay... will you forgive me? 🥺",
        "Sooo... can we be good again? 👀",
        "Come on, I said I'm sorryyy 😭",
        "You know you wanna forgive me 😏",
        "Look how big YES is getting... 👀",
        "At this point, NO is barely an option 😹",
      ],
      celebrate: "I knew you'd say yes 💕",
    },

    meter: {
      title: "Forgiveness Meter",
      subtitle: "Hey {nickname}, tap the button and fill it up 🥺",
      tap: "TAP TO FORGIVE 💗",
      // The highest `from` that is ≤ the current % wins
      levels: [
        { from: 0, emoji: "😤", text: "Still angry..." },
        { from: 10, emoji: "😤", text: "Hmm... maybe a tiny bit softer" },
        { from: 40, emoji: "😶", text: "Okay, I see you trying..." },
        { from: 70, emoji: "🥺", text: "Almost there... I can feel it!" },
        { from: 100, emoji: "🥰", text: "Fully forgiven! 💗" },
      ],
    },

    puzzle: {
      title: "One heart is missing, place it 💘",
      win: "❤️ You won my heart ❤️",
    },

    gate: {
      title: "I have made something for you",
      question: "Do you wanna see it?",
      noTitle: "HOW DARE YOU!?",
      noText: "Okay okay, don't cry... let's try that again 🥺",
      tryAgain: "TRY AGAIN",
      excited: "Are you really excited?",
    },

    youAreMy: {
      title: "You Are My",
      words: [
        "prettiest baby 🥹",
        "sunshine ☀️",
        "heart ❤️",
        "everything ✨",
        "best friend 🫶",
        "whole world 🌍",
        "safe place 🏡",
      ],
    },

    balloons: {
      title: "Each balloon has a sorry",
      subtitle: "Pop them, one by one 🎈",
      label: "SORRY #{n} OF {total}",
      ok: "OKAY 💗",
      counter: "{n} / {total} popped",
      progress: "Forgiveness",
      done: "All {total} popped! 💖",
      messages: [
        {
          title: "I'm sorry, {to}",
          text: "I'm sorry for hurting you. You never deserved to feel that way, and I hate that I was the reason. Your smile is my favourite thing in the world, and I never want to be the one who takes it away.",
        },
        {
          title: "I'm sorry I didn't listen",
          text: "You were trying to tell me how you felt and I was too busy defending myself. I should have just listened. Your feelings always matter to me.",
        },
        {
          title: "I'm sorry for not being present in your life",
          text: "I haven't been as active in your world as you deserve, even though I truly love listening to you. I'm trying, and I promise I'll always be better than this.",
        },
        {
          title: "I promise to do better",
          text: "I promise to be kinder, more patient and more understanding. You are my peace, my home and my favourite person. Please forgive me, {to}?",
          sign: "— {from} ❤️",
        },
      ],
    },

    note: {
      label: "A NOTE",
      heading: "JUST FOR YOU ✦",
      greeting: "To my {nickname},",
      letter: "I'm sorry for being so nonchalant when you needed me to care out loud. I never did it intentionally, and I never meant to make you feel like you don't matter, because you matter to me more than anything. I'm sorry, truly. 💗",
      signature: "Yours always, {from} 💌",
      stamp: "LOVE ❤",
      // The cut-out photo peeking over the corner. Swap for your own (transparent PNG looks best).
      sticker: "assets/photos/cutout.svg",
      stickerAlt: "A little photo sticker",
    },

    gifts: {
      title: "I knew you'd say yes 💕",
      hint: "Tap a gift to open it 🎁",
      labels: ["GIFT 1", "GIFT 2", "GIFT 3"],
      memoriesTitle: "Captured memories",
      songTitle: "A song that reminds me of us",
      songIndex: 0, // which entry of `songs` plays in Gift 2 (0 = first)
      letterGreeting: "Dear Love",
      // Blank lines start a new paragraph
      letter: `I have started this letter a hundred times in my head, and every version begins the same way: I'm sorry.

I'm sorry for the words I said too fast, and for the ones I should have said and didn't. I'm sorry for the silence that came after, when all I wanted was to reach for your hand.

You are the softest part of my days. You are the first person I want to tell good news to, and the only person I want next to me when the news is bad. Somewhere between our silly jokes and our long quiet evenings, you became home to me.

I can't promise I will never mess up again. But I can promise that I will always come back, always listen, and always choose you. Every single time.

Thank you for being patient with me, {nickname}. I love you more than this little website could ever say.`,
      letterSign: "Forever yours",
    },

    surprises: {
      title: "Little Surprises",
      fromLabel: "FROM:",
      toLabel: "TO:",
      date: "DATE: Now",
      valid: "VALID FOR: Forever",
      sealed: "sealed with love, {from} 💌",
    },

    playlist: {
      title: "Songs That Feel Like Us 💗",
      playing: "♪ NOW PLAYING ♪",
      paused: "PAUSED",
    },

    certificate: {
      header: "Your Official Certificate",
      seal: "SORRY ★",
      title: "CERTIFICATE OF APOLOGY",
      presented: "this certificate is presented to",
      name: "My Love", // the big name on the certificate
      body: "This is to certify that {from} is truly, deeply and madly sorry — and that {to} is the most loving, patient and wonderful partner in the whole world.",
      thanks: "Thank you for being so wonderful.",
      save: "Save certificate",
    },

    finale: {
      label: "FOR MY LOVE ✦",
      title: "I Love You",
      sub: "MORE THAN ANYTHING",
      emoji: "💞",
      text: "If you smiled even once while going through this, it was all worth it. Now come here, I owe you a hug. 💗",
      footer: "made with 💗, hugs, and a lot of missing you",
      restart: "Start over ↺",
    },
  },
};

// Exported for the app (plain script, so the site also works when opened straight from a folder).
window.APOLOGY_CONFIG = CONFIG;
