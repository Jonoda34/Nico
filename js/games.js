"use strict";

// El test y el rescate comparten el panel, pero cada partida conserva su propio puntaje.
function questions(rescue) {
  const items = rescue ? config.missions : config.questions;
  let current = 0, score = rescue ? 40 : 0;
  function renderQuestion() {
    const item = items[current];
    show(rescue ? 6 : 4, `
      <div class="eyebrow">${rescue ? "🚨 Simulador de decisiones" : "🔬 Prueba ficticia · Solo por diversión"}</div>
      <h1>${html(rescue ? config.missionTitle : config.quizTitle)}</h1>
      ${rescue ? "" : `<p class="institute">${html(config.institute)}</p>`}
      <div class="panel">
        <div class="quiz-top">
          <span>${rescue ? "Misión" : "Pregunta"} ${current+1} / ${items.length}</span>
          <span id="points">${rescue ? "♥ " + score + " pts" : Math.round(100*current/items.length) + " %"}</span>
        </div>
        <div class="bar"><span style="width:${100*current/items.length}%"></span></div>
        <h2>${html(item.q)}</h2>
        <div class="answers">${item.a.map((answer,i) =>
          `<button class="answer" type="button"><b>${"ABC"[i]}</b>${html(answer)}</button>`).join("")}
        </div>
        <div id="reaction" role="status"></div>
      </div>`, "test");
    const choices = [...document.querySelectorAll(".answer")];
    const advance = () => {
      if (++current < items.length) renderQuestion();
      else if (rescue) certificate(score);
      else analyze(Math.round(score * 97 / (2 * items.length)));
    };
    choices.forEach((choice, index) => {
      choice.onclick = () => {
        choices.forEach(other => other.disabled = true);
        const points = rescue ? item.points[index] : index;
        score += points;
        const loss = points < 0;
        choice.classList.add("picked", loss ? "loss" : "gain");
        $(".bar span").style.width = 100*(current+1)/items.length + "%";
        burst(choice, loss ? "💔" : "♥");
        music.chime(loss ? [60,54] : [72,79]);
        if (!rescue) {
          $("#points").textContent = Math.round(100*(current+1)/items.length) + " %";
          later(advance, motion.matches ? 90 : 475);
          return;
        }
        $("#points").textContent = "♥ " + score + " pts";
        $("#reaction").innerHTML = `<p class="appear"><strong>${loss ? "" : "+"}${points} pts</strong> · ${html(item.reactions[index])}</p>
          ${button(current === items.length-1 ? "Recibir mi diploma" : "Siguiente misión")}`;
        $("#next").onclick = advance;
        $("#next").focus({ preventScroll: true });
        $("#next").scrollIntoView({block: "nearest", behavior: motion.matches ? "instant" : "smooth"});
      };
    });
  }
  renderQuestion();
}

function analyze(percent) {
  if (motion.matches) return result(percent);
  show(4, `<div class="scanner" aria-hidden="true">🔬</div>
    <h1 aria-live="polite"></h1><div class="bar"><span></span></div>`, "processing");
  skippable(() => result(percent));
  function step(i) {
    $(".processing h1").textContent = config.analysis[i];
    $(".bar span").style.width = 100*(i+1)/config.analysis.length + "%";
    music.chime(i === config.analysis.length-1 ? [52,44] : [72+i]);
    later(() => i+1 < config.analysis.length ? step(i+1) : result(percent), 1450);
  }
  step(0);
}

function result(percent) {
  const [emoji, heading, detail] = config.results[percent < 30 ? 0 : percent < 70 ? 1 : 2];
  show(4, `<div class="eyebrow">${emoji} Nivel de migaje</div>
    <strong class="number">${percent} %</strong>
    <div class="bar"><span style="width:${percent}%"></span></div>
    <div class="eyebrow">Diagnóstico ficticio</div>
    <h1>${html(heading)}</h1><p>${html(detail)}</p>
    <div class="actions">${button("Continuar")}${button("↻ Repetir el test","retryQuiz","secondary")}</div>`, "result");
  if (percent >= 70) confetti();
  $("#next").onclick = chase;
  $("#retryQuiz").onclick = () => questions(false);
}

function chase() {
  const game = config.chase;
  show(5, `<div class="eyes" aria-hidden="true">👀</div>
    <p>${html(game.intro)}</p><h1>${html(game.title)}</h1>
    <div class="arena"><button id="yes" class="primary" type="button">✅ ${html(game.yes)}</button></div>
    <button id="no" class="secondary" type="button">❌ ${html(game.no)}</button>
    <p id="joke" role="status"></p>`, "chase");
  const yes = $("#yes");
  const spots = [["100%", "0%"], ["0%", "100%"], ["50%", "0%"]];
  let escapes = 0, dodged = false;
  function reply(index) {
    show(5, `<div class="eyes" aria-hidden="true">${index ? "😭" : "🤭"}</div>
      <h1>${html(game.replies[index])}</h1>${button("Continuar")}`, "chase");
    music.chime([62,67,74]);
    $("#next").onclick = () => questions(true);
  }
  // A touch can generate a click even after the button moves (implicit pointer capture).
  yes.onpointerdown = event => {
    dodged = false;
    if (event.button !== 0 || motion.matches || escapes >= spots.length) return;
    event.preventDefault();
    dodged = true;
    const [x,y] = spots[escapes];
    yes.style.left = x;
    yes.style.top = y;
    yes.style.transform = `translate(-${x}, -${y})`;
    $("#joke").textContent = game.jokes[escapes++];
    music.chime([60 + escapes*4,72 + escapes*4]);
  };
  yes.onclick = event => {
    if (!event.detail || !dodged) reply(0);
  };
  $("#no").onclick = () => reply(1);
}

function certificate(score) {
  show(6, `<h1>¡Misión completada!</h1>
    <article class="diploma">
      <span class="eyebrow">Certificado de grado</span>
      <h2>🎓 ${html(config.name)}</h2>
      <p>${html(config.diploma[0])}</p>
      <strong>${html(config.diploma[1])}</strong>
      <div class="seal">✦ Aprobada ✦</div>
      <div>Amor propio · ${score} puntos</div>
    </article>${button("Continuar")}`, "graduation");
  music.chime([60,64,67,72,79]);
  confetti();
  $("#next").onclick = moment;
}
