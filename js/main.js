"use strict";

const stage = $("#stage");
const skip = $("#skip");
const timers = new Set();
const personalize = value => value.replaceAll("{nombre}", () => config.name);
const html = value => personalize(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const button = (label, id = "next", style = "primary") =>
  `<button type="button" class="${style}" id="${id}">${label}${style === "primary" ? icon("arrow") : ""}</button>`;
const crown = '<img class="crown" src="assets/images/crown.svg" alt="">';
let scene = 0;

function later(callback, delay) {
  const timer = setTimeout(() => {
    timers.delete(timer);
    callback();
  }, delay);
  timers.add(timer);
}
function clearTimers() {
  timers.forEach(clearTimeout);
  timers.clear();
  skip.hidden = true;
  skip.onclick = null;
}
function skippable(finish, label = "Omitir") {
  skip.firstChild.textContent = label + " ";
  skip.hidden = false;
  skip.onclick = () => {
    clearTimers();
    finish();
    stage.focus({ preventScroll: true });
  };
}

function show(number, content, style = "") {
  clearTimers();
  if (number !== scene) {
    scene = number;
    document.body.dataset.scene = scene;
    $("#progress").setAttribute("aria-valuenow", scene);
    $("#progress").innerHTML = Array.from({length: 8}, (_,i) =>
      `<i class="${i+1 === scene ? "active" : i < scene ? "past" : ""}"></i>`).join("");
    $("#particles").replaceChildren();
    music.set(["dream","party","crown","crown","crown","crown","letter","dream"][scene-1]);
  }
  stage.innerHTML = `<section class="frame ${style}">${content}</section>`;
  window.scrollTo(0,0);
  stage.focus({preventScroll: true});
}

// Replace one line at a time so screen readers announce each complete phrase.
function sequence(lines, durations, finish, style = "") {
  if (motion.matches) {
    show(scene, `<div class="sequence"><h1>${lines.map(html).join("<br>")}</h1></div>${button("Continuar")}`, style);
    $("#next").onclick = finish;
    return;
  }
  function line(i) {
    const heading = $(".sequence h1");
    heading.textContent = personalize(lines[i]);
    heading.classList.remove("appear");
    void heading.offsetWidth;
    heading.classList.add("appear");
    later(i === lines.length - 1 ? finish : () => line(i+1), durations[i]);
  }
  show(scene, '<div class="sequence" aria-live="polite"><h1></h1></div>', style);
  skippable(finish);
  line(0);
}

function intro() {
  const lines = config.intro;
  show(1, `
    <h1>${html(lines[0])} <em>${html(lines[1])}</em></h1>
    <div class="intro-lines" aria-live="polite"></div>
    <div class="present" aria-hidden="true">
      <div class="halo"></div>
      <img src="assets/images/gift.svg" alt="">
      <i class="glint"></i><i class="glint"></i><i class="glint"></i><i class="glint"></i>
    </div>
    ${button(icon("gift-icon") + "Abrir mi regalo", "openGift")}
  `, "intro");
  const message = $(".intro-lines");
  function display(i) {
    message.innerHTML = `<p class="appear">${html(lines[i])}</p>`;
  }
  if (motion.matches) {
    message.innerHTML = lines.slice(2).map(html).join(" ");
  } else {
    later(() => display(2), 1000);
    later(() => display(3), 4700);
    later(() => display(4), 8100);
  }
  $("#openGift").onclick = () => {
    clearTimers();
    music.start();
    $("#openGift").disabled = true;
    $(".intro").classList.add("opening");
    music.chime([64,67,72,76,79]);
    burst($(".present"), "♥");
    if (motion.matches) greeting();
    else later(greeting, 660);
  };
}

function greeting() {
  show(2, `<div class="celebrate">🎉</div><h1>${html(config.birthday)}</h1>`, "shout");
  confetti(100);
  const interruption = () => {
    music.chime([57,52,47,38]);
    music.set("game");
    sequence(config.reveal.slice(0,2), [1550,2600], royal, "interrupt");
  };
  if (motion.matches) {
    stage.firstElementChild.insertAdjacentHTML("beforeend", button("Continuar"));
    $("#next").onclick = interruption;
  } else {
    skippable(royal);
    later(interruption, 3200);
  }
}
function royal() {
  show(2, `${crown}<h1>${html(config.reveal[2])}</h1>
    <p>${html(config.reveal[3])}</p>${button("Aceptar mi corona 👑")}`, "royal");
  music.set("crown");
  confetti(145);
  $("#next").onclick = () => {
    music.retryCrown();
    award(0);
  };
}

function award(index) {
  const [symbol, title, detail, extra] = config.awards[index];
  const last = index === config.awards.length - 1;
  show(3, `<h1>Premios y reconocimientos</h1>
    <button type="button" class="award tone-${index} ${last ? "special" : ""}" aria-expanded="false">
      <span class="eyebrow">Premio ${index+1} de ${config.awards.length}</span>
      <span class="medal" aria-hidden="true">${symbol}</span>
      <strong>${html(title)}</strong>
      <span>${html(detail)}</span>
      <span class="comment">✦ Toca para ver el veredicto ✦</span>
    </button>
    ${button(last ? "Ir al detector de migajas" : "Siguiente premio")}`, "awards");
  const card = $(".award");
  card.onclick = () => {
    burst($(".medal"), last ? "♥" : "★");
    music.chime([67,72,76,79]);
    card.setAttribute("aria-expanded", "true");
    $(".comment").textContent = personalize(extra);
  };
  if (last) {
    card.click();
    confetti(38, true);
  }
  $("#next").onclick = () => last ? questions(false) : award(index+1);
}

function moment() {
  show(7, "");
  sequence(config.prelude, [2300,2600,3300], () => letter(true), "quiet");
}
function letter(type = false) {
  const paragraphs = config.letter.map(personalize);
  show(7, `<article class="paper">
    <div class="ornament" aria-hidden="true">✦ ♡ ✦</div>
    <div id="writing" aria-hidden="true"></div>
    <div id="fullLetter" hidden>${config.letter.map(p => `<p>${html(p)}</p>`).join("")}</div>
    <div id="memories" hidden></div>
    <div class="ornament" aria-hidden="true">♥</div>
    </article>${button("Continuar")}`, "letter");
  const writing = $("#writing");
  const next = $("#next");
  next.hidden = true;
  next.onclick = farewell;
  for (const photo of config.photos) {
    const figure = document.createElement("figure");
    const image = new Image();
    image.alt = photo.alt || "";
    image.loading = "lazy";
    image.onerror = () => figure.remove();
    image.src = photo.src;
    figure.append(image);
    if (photo.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption;
      figure.append(caption);
    }
    $("#memories").append(figure);
  }
  function finish() {
    clearTimers();
    writing.hidden = true;
    $("#fullLetter").hidden = false;
    $("#memories").hidden = false;
    next.hidden = false;
    $(".letter").classList.remove("typing");
  }
  if (!type || motion.matches) return finish();
  $(".letter").classList.add("typing");
  skippable(finish, "Ver completa");
  let line = 0, position = 0;
  const text = paragraphs.map(p => Array.from(p));
  function write() {
    if (position === 0) writing.append(document.createElement("p"));
    const char = text[line][position++];
    writing.lastElementChild.textContent += char || "";
    if (position >= text[line].length) {
      line++;
      position = 0;
    }
    if (line === text.length) finish();
    else later(write, position === 0 ? 580 : /[.,!]/.test(char) ? 180 : 44);
  }
  write();
}

function farewell() {
  show(8, `
    <img class="final-heart" src="assets/images/heart.svg" alt="">
    <h1>${html(config.birthday)}</h1>
    <p>${html(config.farewell[0])}</p>
    <p class="punchline" aria-live="polite"></p>
    <div class="actions">${button("🎉 Volver a celebrar", "restart")}${button("💌 Leer mi carta otra vez", "reread", "secondary")}</div>
  `, "final");
  const surprise = () => {
    clearTimers();
    $(".punchline").textContent = personalize(config.farewell[1]);
    $(".punchline").classList.add("appear");
    music.set("party");
    music.chime([65,69,72,77,81,84]);
    confetti(140, true);
    burst($(".final-heart"), "♥");
    later(() => burst($(".final h1"), "♥"), 850);
  };
  if (motion.matches) surprise();
  else {
    skippable(surprise);
    later(surprise, 3400);
  }
  $("#restart").onclick = intro;
  $("#reread").onclick = () => letter();
}

motion.addEventListener("change", () => {
  if (motion.matches) {
    $("#particles").replaceChildren();
    document.querySelectorAll(".burst").forEach(dot => dot.remove());
    if (!skip.hidden) skip.click();
  }
});
$("#brand").textContent = "Para " + config.name;
intro();
