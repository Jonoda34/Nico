const motion = matchMedia("(prefers-reduced-motion: reduce)");
const $ = selector => document.querySelector(selector);
const random = (min, max) => min + Math.random() * (max - min);

function nightSky() {
  const field = $("#stars");
  // Keep the larger ornaments away from the central text.
  for (let i = 0; i < 155; i++) {
    const star = document.createElement("i");
    const bright = i < 25;
    star.className = bright ? "twinkle" : "dust";
    star.style.left = (bright ? random(2, 30) + (i % 2 ? 68 : 0) : random(0, 100)) + "%";
    star.style.top = random(bright ? 11 : 1, 94) + "%";
    star.style.width = (bright ? random(6, 19) : random(1, 3)) + "px";
    star.style.animationDelay = -random(0, 5) + "s";
    field.append(star);
  }
  [[21,46,-22,23],[74,32,18,16],[82,57,20,31],[12,62,12,14],[32,22,-14,12],[68,68,-22,14]].forEach(([x,y,r,w]) => {
    const heart = document.createElement("i");
    heart.className = "floating";
    heart.innerHTML = '<svg viewBox="0 0 32 30"><use href="#heart"/></svg>';
    heart.style.cssText = `left:${x}%;top:${y}%;width:${w}px;rotate:${r}deg;animation-delay:-${y/9}s`;
    field.append(heart);
  });
}

function confetti(count = 65, finale = false) {
  if (motion.matches) return;
  const palette = ["#ff68a1", "#ffda6c", "#a7f1d9", "#bc96ff", "#fff", "#ff8855"];
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "confetti";
    if (finale && i % 4 === 0) el.classList.add("love");
    el.style.left = random(0, 100) + "%";
    el.style.background = palette[i % palette.length];
    el.style.setProperty("--dur", random(2.4, 4.7) + "s");
    el.style.setProperty("--drift", random(-110, 110) + "px");
    el.style.setProperty("--angle", random(0, 360) + "deg");
    el.style.animationDelay = random(0, 0.85) + "s";
    fragment.append(el);
  }
  $("#particles").append(fragment);
}
$("#particles").addEventListener("animationend", event => event.target.remove());

function burst(element, symbol = "✦") {
  if (motion.matches) return;
  const box = element.getBoundingClientRect();
  for (let i = 0; i < 14; i++) {
    const dot = document.createElement("span");
    dot.className = "burst";
    dot.textContent = i % 2 ? "✦" : symbol;
    const angle = i * Math.PI / 7;
    const radius = random(68, 165);
    dot.style.cssText = `left:${box.left + box.width/2}px;top:${box.top + box.height/2}px;--x:${Math.cos(angle)*radius}px;--y:${Math.sin(angle)*radius}px`;
    dot.addEventListener("animationend", () => dot.remove(), { once: true });
    document.body.append(dot);
  }
}

// El gesto de abrir el regalo habilita el audio en navegadores móviles.
const music = (() => {
  const button = $("#sound");
  const songs = {
    dream: [485, [60,64,67,76,74,67,64,67,57,60,64,72,71,67,64,62]],
    party: [210, [65,69,72,77,0,72,74,76,77,0,81,79,74,72,69,72]],
    game: [290, [57,64,69,72,0,71,64,67,53,60,65,69,67,64,60,0]]
  };
  let context, bus, interval, track, crownTrack;
  let theme = "dream", enabled = true, started = false;

  function tone(note, length = .35, volume = .05, delay = 0, type = "sine") {
    if (!bus || !note) return;
    const osc = context.createOscillator();
    const gain = context.createGain();
    const time = context.currentTime + delay;
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + .024);
    gain.gain.exponentialRampToValueAtTime(.0001, time + length);
    osc.connect(gain).connect(bus);
    osc.start(time);
    osc.stop(time + length);
  }

  // Ocho compases originales. Bajo sostenido, arpegios y una voz aguda muy tenue.
  function piano() {
    const bars = [
      [41, 60, 64, 69, 72, 67, 64, 60], [48, 55, 64, 67, 71, 72, 67, 0],
      [45, 57, 60, 64, 69, 71, 72, 64], [43, 55, 59, 62, 67, 0, 62, 59],
      [41, 57, 60, 65, 69, 72, 76, 72], [40, 55, 60, 64, 74, 72, 67, 64],
      [38, 57, 62, 65, 69, 67, 65, 62], [43, 55, 62, 65, 67, 71, 72, 0]
    ];
    let beat = 0;
    const play = () => {
      const i = beat % 8;
      const note = bars[Math.floor(beat / 8) % bars.length][i];
      if (note) {
        const level = i === 0 ? .043 : i === 4 ? .042 : .029;
        tone(note, i === 0 ? 5.4 : 3.2, level);
        tone(note + 12, 1.65, level * .22, .006);
        tone(note + 19, .72, level * .07, .01);
        tone(note, 2.6, level * .12, .26);
      }
      beat++;
    };
    play();
    interval = setInterval(play, 535);
  }
  function synth() {
    clearInterval(interval);
    if (theme === "letter") return piano();
    const kind = theme === "crown" ? (Number(document.body.dataset.scene) < 4 ? "party" : "game") : theme;
    const [pace, notes] = songs[kind];
    let beat = 0;
    const play = () => {
      const note = notes[beat % notes.length];
      tone(note, pace / 360, .048, 0, kind === "game" ? "triangle" : "sine");
      if (beat % 4 === 0) tone(note - 12, pace / 260, .04);
      beat++;
    };
    play();
    interval = setInterval(play, pace);
  }

  function localTrack() {
    if (theme !== "crown") return new Audio(config.music[theme]);
    // Reutilizar el reproductor conserva la posición al silenciar o cambiar de pestaña.
    if (!crownTrack) {
      const song = new Audio(config.music.crown);
      song.addEventListener("loadedmetadata", () => {
        const offset = config.music.crownStart;
        if (offset > 0 && offset < song.duration) song.currentTime = offset;
      }, { once: true });
      crownTrack = song;
    }
    return crownTrack;
  }

  function stop(fade) {
    clearInterval(interval);
    if (bus) {
      const previous = bus;
      const now = context.currentTime;
      previous.gain.cancelScheduledValues(now);
      previous.gain.setTargetAtTime(0, now, fade ? .19 : .012);
      setTimeout(() => previous.disconnect(), fade ? 1000 : 80);
      bus = null;
    }
    if (track) {
      const previous = track;
      track = null;
      if (fade) {
        const initial = previous.volume;
        const timer = setInterval(() => {
          previous.volume = Math.max(0, previous.volume - initial / 18);
          if (previous.volume < .001 || !enabled || document.hidden || theme !== "letter") {
            clearInterval(timer);
            previous.pause();
          }
        }, 50);
        // Algunos navegadores móviles solo permiten cambiar el volumen físico.
        setTimeout(() => { clearInterval(timer); previous.pause(); }, 1000);
      } else previous.pause();
    }
  }

  function refresh(fade = false) {
    stop(fade);
    if (!enabled || !started || document.hidden || !context) return;
    const level = config.music.generalGain ?? 1;
    bus = context.createGain();
    bus.connect(context.destination);
    if (theme === "letter") {
      bus.gain.setValueAtTime(.06 * level, context.currentTime);
      bus.gain.linearRampToValueAtTime(level, context.currentTime + 2.3);
    } else bus.gain.value = level;
    if (config.music[theme]) {
      const next = localTrack();
      track = next;
      next.loop = true;
      const baseVolume = theme === "letter" ? .24 : .42;
      next.volume = theme === "crown" ? .42 : Math.min(1, baseVolume * level);
      next.play().catch(() => { if (track === next) synth(); });
    } else synth();
  }

  function start() {
    if (!enabled || started) return;
    try {
      context ??= new (window.AudioContext || window.webkitAudioContext)();
      started = true;
      context.resume().catch(() => {});
      refresh();
    } catch {
      enabled = false;
      button.setAttribute("aria-pressed", "false");
      button.title = "Sonido no disponible";
    }
  }
  button.onclick = () => {
    enabled = !enabled;
    button.setAttribute("aria-pressed", String(enabled));
    button.title = enabled ? "Silenciar" : "Activar sonido";
    if (enabled) start();
    else {
      started = false;
      stop(false);
    }
  };
  document.addEventListener("visibilitychange", () => refresh());
  return {
    start,
    set(value) {
      if (theme === value) return;
      if (theme === "crown") crownTrack = null;
      theme = value;
      refresh(theme === "letter");
    },
    retryCrown() {
      if (enabled && track?.paused) {
        const next = track;
        next.play().then(() => { if (next === track) clearInterval(interval); }).catch(() => {});
      }
    },
    chime(notes = [72,76,79]) {
      if (theme === "crown" && track && !track.paused) return;
      notes.forEach((note,i) => tone(note,.5,.08,i*.085));
    }
  };
})();
nightSky();
