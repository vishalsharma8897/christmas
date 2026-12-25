
const data = {
  letter: [
    "Merry Christmas, mera bachhaaa! ❤️",

    "Iss baar toh khair nahi, par next Christmas pakka church chalenge. Wahan cake bhi khaenge aur aapki 5 achhi-achhi photos bhi kheench dunga. 😂",

    "Normal gifts toh sab de denge aapko... but I'll give you my love and care for a lifetime. ❤️",

    "Aaram se dekho yeh site... kyunki yeh sirf ek website nahi, humari poori story hai. 🥹",

    "When you laugh, it feels like everything is so beautiful. Toh please keep smiling, daant faad faad ke... because I absolutely love seeing you happy.",

    "I love that inner sweet bachha inside you, jo itne saare nakhre bhi karta hai aur utna hi pyaara bhi hai. ❤️",

    "You know what makes you so special? You try to understand me. Haan, thoda bohot lad bhi lete hain hum, but at the end of the day, we always learn something new about each other.",

    "Aur usse bhi pyaari cheez jo mujhe lagti hai woh yeh hai ki aap har chhoti-badi cheez mujhse share karti ho. I genuinely love that. It makes me feel so close to you. ❤️",

    "Bas ek request hai... agli baar se meri pant mat lekar bhagna! 😂😂😂",

  ],

 
memories: [
  {
    title: "Our First Metro Date",
    caption: "The beginning of our little story. ❤️",
    meta: "Kirti Nagar is love",
    file: "FirstMetroDate.jpeg"
  },
  {
    title: "Adventure Park",
    caption: "Yeh aapke clature ko bhi mujhse pyaar ho gaya tha. 😂❤️",
    meta: "I can still feel our first kiss at Snow City. 🥹",
    file: "AdventurePark1.jpeg"
  },
  {
    title: "Plane Date",
    caption: "Kha jaaun aapko lalalalalaaa. 🤌🏻❤️",
    meta: "Aapki smile... uff!",
    file: "AdventurePark2.jpeg"
  },
  {
    title: "Korean Food We'll Never Try Again",
    caption: "Isse achha toh mere haath ki Maggi kha lete. 😂",
    meta: "Tagore Garden Mall",
    file: "koreanFood.jpeg"
  },
  {
    title: "My Favourite Moment",
    caption: "That forehead kiss. 🥹",
    meta: "Our private theatre date",
    file: "PrivateTheatreForeheadKiss.jpeg"
  },
  {
    title: "Just Us",
    caption: "My favourite picture of ours. ❤️",
    meta: "Our little world",
    file: "BestPIc2.jpeg"
  },
  {
    title: "First Unboxing 😂😂😂",
    caption: "Everything about you is lovely.",
    meta: "Special thanks to Miss Softie and Miss Kitty",
    file: "lips.jpeg"
  },
  {
    title: "Finally, One Good Mirror Selfie",
    caption: "I'll always keep you safe, baby. ❤️",
    meta: "Just us",
    file: "safe.jpeg"
  },
  {
    title: "One More Selfie",
    caption: "Because one picture is never enough.",
    meta: "Our memories",
    file: "white.jpeg"
  },
  {
    title: "Even From Afar",
    caption: "My favourite person on my screen.",
    meta: "Our video calls",
    file: "VideoCall.jpeg"
  },
  {
    title: "My Beautiful Babyy",
    caption: "Mere se zyada aapko koi pyaar nahi kar sakta, haan nahi toh... ❤️",
    meta: "Just my Siyu",
    file: "BestPIc1.jpeg"
  },
  {
    title: "Those Pretty Eyes",
    caption: "I could look at them forever.",
    meta: "My favourite view",
    file: "Eyes.jpeg"
  }
],


  gifts: [
    ["A favourite notification", "A message from you is the kind of interruption I would happily put on my calendar."],
    ["The smile situation", "Your smile deserves its own Christmas lights. It is already doing most of the sparkling."],
    ["Ordinary, but better", "I want the big adventures with you. But I also want the wonderfully ordinary days in between."],
    ["Camera confession", "I may be your photographer, but I’m also the person quietly hoping to be in more pictures beside you."],
    ["A little extra", "Ten presents? Slightly excessive. Making you feel special? Absolutely worth it."],
    ["Team you", "For your big dreams, your small wins, and the days that need a little encouragement: I want to be in your corner."],
    ["A Little Shopping Treat 🎁", "A little something for my Siyu to buy whatever makes her happy. ❤️"],
  ],
  
quiz: [
  {
    q: "Where did our first date happen?",
    a: [
      "Kirti Nagar ❤️",
      "Rajiv Chowk",
      "Adventure Island"
    ],
    correct: 0
  },
  {
    q: "Which food outing would we happily never repeat? 😂",
    a: [
      "Our Maggi date",
      "That Korean food experience",
      "Our pizza outing"
    ],
    correct: 1
  },
  {
    q: "What is one thing my Siyu should never do again?",
    a: [
      "Steal my pants 😂",
      "Steal my hoodie",
      "Steal my phone"
    ],
    correct: 0
  }
],

};
const $ = s => document.querySelector(s);
const letter = $("#letterText");
data.letter.forEach(line => { const p = document.createElement("p"); p.textContent = line; letter.append(p) });
let letterOpened = false;
$("#envelope").addEventListener("click", () => { if (letterOpened) return; letterOpened = true; $("#envelope").classList.add("opened"); $("#letterContent").classList.add("visible"); });
const grid = $("#memoryGrid");
data.memories.forEach((m, i) => {
  const card = document.createElement("button"); card.className = "memory-card"; card.style.setProperty("--tilt", `${[-1.2, .8, -.7, .7, -1, .9][i]}deg`);

let media = m.file
  ? `<img class="photo-placeholder" src="assets/photos/${m.file}" alt="${m.title}">`
  : `<div class="photo-placeholder"><span class="camera">▢</span><span>Our photo goes here</span></div>`;
 card.innerHTML = `<div class="tiny">NO. ${String(i + 1).padStart(2, "0")}</div>${media}<h3>${m.title}</h3><p>${m.caption}</p><p class="memory-meta">${m.meta}</p>`; card.addEventListener("click", () => openModal(m.title, `${m.caption} ${m.meta} —`)); grid.append(card)
});
let unwrapped = 0;

data.gifts.forEach((g, i) => {
  const b = document.createElement("button");
  b.className = "gift-box";

  const colors = [
    ["#651e2a", "#f0d18d", "#f0d18d"],
    ["#173b2b", "#dfbd79", "#e8ca88"],
    ["#c6ad68", "#e9d79e", "#16291d"]
  ];

  const c = colors[i % 3];

  b.style.setProperty("--box", c[0]);
  b.style.setProperty("--ribbon", c[1]);
  b.style.setProperty("--gift-ink", c[2]);

  b.innerHTML = `
    <span class="gift-bow">ღ</span>
    <span class="gift-number">${String(i + 1).padStart(2, "0")}</span>
    <span class="gift-caption">Something just for you</span>
  `;

  b.addEventListener("click", () => {
    if (!b.dataset.opened) {
      b.dataset.opened = "yes";
      unwrapped++;
      $("#giftProgress").textContent =
        `${unwrapped} of 10 little gifts unwrapped`;
    }

    if (i === 0) {
      openModal("A voice from your bhondu ❤️", "");

      $("#modalBody").innerHTML = `
        <div class="voice-gift">
          <p>Ek chhota sa message hai meri Siyu ke liye... 🥹</p>
          <audio controls preload="metadata" style="width:100%">
            <source src="assets/voicenote.mp4" type="audio/mp4">
            Your browser does not support audio playback.
          </audio>
          <p>I love you billu...❤️</p>
        </div>
      `;
    } 
    
else if (i === 1) {
  openModal("A little piece of us ❤️", "");

  $("#modalBody").innerHTML = `
    <div class="photo-gift">
      <div class="photo-envelope">
        <div class="envelope-heart">♥</div>
        <div class="envelope-text">For my Siyu</div>
      </div>

      <div class="revealed-photo">
        <img
          src="assets/photos/BestPIc2.jpeg"
          alt="Our favourite picture"
        >
        <p class="handwritten-message">
          My favourite place will always be next to you. ❤️
        </p>
      </div>
    </div>
  `;
}

else if (i === 2) {
  openModal("Expiry date..forever ❤️", "");

  $("#modalBody").innerHTML = `
    <div class="date-coupon">
      <div class="coupon-top">♡ A SPECIAL COUPON ♡</div>
      <div class="coupon-title">Liftime subscription of your bhondu</div>
      <div class="coupon-divider">✦ ✦ ✦</div>
      <div class="coupon-footer">
        VALID FOREVER · NO EXPIRY ❤️
      </div>
    </div>
  `;
}

else if (i === 3) {
  openModal("Little things I adore about you ❤️", "");

  $("#modalBody").innerHTML = `
    <div class="love-notes">
      <div class="love-note">Your beautiful smile.That inner sweet bachha inside you 🥹</div>
      <div class="love-note">The way you share every little thing with me.</div>
      <div class="love-note">Your cute cute softies..😂 woh soft soft gaal ...ur smell..ur kitty too..everything</div>
    </div>
  `;
}

else if (i === 4) {
  openModal("Our little bucket list ✨", "");

  $("#modalBody").innerHTML = `
    <div class="bucket-list">
      <div class="bucket-heading">Things we still have to do ❤️</div>

      <div class="bucket-item">☐ Go to a church together next Christmas 🎄</div>
      <div class="bucket-item">☐ Take lots of pretty pictures together 📸</div>
      <div class="bucket-item">☐ Explore a new city together ✈️</div>
      <div class="bucket-item">☐ Have a cute little midnight food date 🍜</div>
      <div class="bucket-item">☐ Watch the snowfall together ❄️</div>
      <div class="bucket-item">☐ Make a lifetime of memories 🥹</div>

      <p class="bucket-footer">And many, many more with you. ♡</p>
    </div>
  `;
}


else if (i === 5) {
  openModal("A little surprise for you ❤️", "");

  $("#modalBody").innerHTML = `
    <div class="scratch-container">
      <p class="scratch-hint">
        Something special is hidden here...
        Scratch to find out! 🥹
      </p>

      <div class="scratch-card">
        <div class="scratch-message">
          <span>YOU ARE MY FAVOURITE</span>
          <h3>Person. Always. ❤️</h3>
          <p>
            No gift could ever be as special
            as having you in my life.
          </p>
          <strong>Love you, Siyu! ♡</strong>
        </div>
        <canvas id="scratchCanvas"></canvas>
      </div>

      <p class="scratch-footer">
        Go on babyyy, scratch it! 😂
      </p>
    </div>
  `;

  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  ctx.fillStyle = "#c5a45d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f2dfae";
  ctx.font = "bold 17px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("✦ SCRATCH HERE ✦", canvas.width / 2, canvas.height / 2);

  ctx.globalCompositeOperation = "destination-out";

  let scratching = false;

  function scratch(e) {
    if (!scratching) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 19, 0, Math.PI * 2);
    ctx.fill();
  }

  canvas.addEventListener("pointerdown", e => {
    scratching = true;
    canvas.setPointerCapture(e.pointerId);
    scratch(e);
  });

  canvas.addEventListener("pointermove", scratch);

  canvas.addEventListener("pointerup", () => {
    scratching = false;
  });

  canvas.addEventListener("pointercancel", () => {
    scratching = false;
  });
}

else if (i === 6) {
  openModal("A little treat for my Siyu 💚", "");

  $("#modalBody").innerHTML = `
    <div class="blinkit-gift">
      <div class="blinkit-card">
        <div class="blinkit-brand">blinkit<span>⚡</span></div>
        <div class="blinkit-label">A LITTLE TREAT FOR YOU</div>
        <div class="blinkit-amount">₹500</div>
        <div class="blinkit-message">
          Because my babyy deserves all the little happiness. 💚
        </div>
      </div>


      <button class="blinkit-reveal" id="revealBlinkit">
        Reveal my gift 🎁
      </button>

      <div class="blinkit-details" id="blinkitDetails" hidden>
        <div>7100388094414892</div>
        <strong>684860</strong>
        <p>Happy shopping, my love! ❤️</p>
      </div>

      <div class="blinkit-sign">With love, your bhondu ♡</div>
    </div>
  `;

  $("#revealBlinkit").addEventListener("click", () => {
    $("#blinkitDetails").hidden = false;
    $("#revealBlinkit").hidden = true;
  });
}


else {
      openModal(g[0], g[1]);
    }
  });

  $("#giftGrid").append(b);
});
let qi = 0;
function openModal(title, body) { $("#modalTitle").textContent = title; $("#modalBody").textContent = body; $("#modal").classList.add("open"); $("#modal").setAttribute("aria-hidden", "false") }
function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModal").onclick = (e) => {
  e.preventDefault();
  e.stopPropagation();
  closeModal();
};

document.getElementById("modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
document.querySelectorAll(".coupon-card button").forEach(b => b.addEventListener("click", () => { b.textContent = b.dataset.saved ? "Add to our wishlist" : "On our wishlist ✓"; b.dataset.saved = b.dataset.saved ? "" : "yes" }));
// Try autoplay first. If the browser blocks sound, start it on Siya's very first
// interaction anywhere on the page (tap, click, or key press). No music button needed.
const music = $("#bgMusic");
music.volume = 0.34;
let musicStarted = false;
function startMusicFromInteraction() {
  if (musicStarted) return;
  const attempt = music.play();
  if (attempt && typeof attempt.then === "function") {
    attempt.then(() => {
      musicStarted = true;
      document.removeEventListener("pointerdown", startMusicFromInteraction);
      document.removeEventListener("touchstart", startMusicFromInteraction);
      document.removeEventListener("keydown", startMusicFromInteraction);
    }).catch(() => { });
  }
}
music.play().then(() => { musicStarted = true; }).catch(() => {
  // Expected on browsers that block audible autoplay; wait for any user gesture.
});
document.addEventListener("pointerdown", startMusicFromInteraction);
document.addEventListener("touchstart", startMusicFromInteraction, { passive: true });
document.addEventListener("keydown", startMusicFromInteraction);
music.addEventListener("error", () => console.info("The Christmas soundtrack could not be loaded."));
const snow = $("#snow"); for (let i = 0; i < 48; i++) { const f = document.createElement("span"); f.className = "flake"; f.textContent = "•"; f.style.left = Math.random() * 100 + "%"; f.style.animationDuration = (9 + Math.random() * 16) + "s"; f.style.animationDelay = (-Math.random() * 20) + "s"; f.style.fontSize = (5 + Math.random() * 9) + "px"; snow.append(f) }
