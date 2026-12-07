/* =====================================================================
   journey.js: "Training run: me". Every career step is a checkpoint
   on a vertical timeline that fills as the run plays (it auto-plays when
   the section comes into view). Click a checkpoint to step inside it
   (Portal). Layout is cached on measure(), never read per frame.
   ===================================================================== */
const Journey = (() => {
  const sec = $("#journey"), stage = sec.querySelector(".jstage"), tl = $("#jtl");
  const N = JOURNEY.length, hooks = {};
  let idx = -1, visible = false, absTop = 0, secH = 0, vh = innerHeight;
  let rowY = [], rowX = 0, railTop = 0, fillPx = -1, prog = 0;

  /* ---------- DOM ---------- */
  $("#jdots").innerHTML = JOURNEY.map((c,i) => `<button data-i="${i}" style="--c:${c.color}" title="${esc(c.title)}"><i></i><span>${c.tag}</span></button>`).join("");
  $$("#jdots button").forEach(b => b.addEventListener("click", () => goto(+b.dataset.i)));
  tl.innerHTML = `<div class="jrail"><i id="jfill"></i></div>` + JOURNEY.map((c,i) => `
    <button class="jrow${c.future ? " fut" : ""}" data-i="${i}" style="--c:${c.color}">
      <i class="dm"></i>
      <span class="jm"><span class="jh"><b>${c.id}</b><span class="tg">${c.tag}</span><span class="dt">${c.date}</span></span>
      <span class="jt">${esc(c.title)}</span>
      <span class="js"></span></span>
    </button>`).join("");
  const rows = $$("#jtl .jrow"), fill = $("#jfill"), rail = tl.querySelector(".jrail");
  rows.forEach(r => r.addEventListener("click", () => { const i = +r.dataset.i; goto(i); const b = r.querySelector(".dm").getBoundingClientRect(); Portal.open(i, {x:b.left+b.width/2, y:b.top+b.height/2}); }));

  function measure(){
    vh = innerHeight; absTop = sec.getBoundingClientRect().top + scrollY; secH = sec.offsetHeight;
    const sr = stage.getBoundingClientRect(), tr = tl.getBoundingClientRect();
    rowY = rows.map(r => { const d = r.querySelector(".dm").getBoundingClientRect(); return {y:d.top + d.height/2 - sr.top, rel:d.top + d.height/2 - tr.top, x:d.left + d.width/2 - tr.left}; });
    rowX = tr.right; fillPx = -1;
    if (rowY.length){ railTop = rowY[0].rel; rail.style.top = railTop + "px"; rail.style.left = rowY[0].x + "px"; rail.style.height = (rowY[N-1].rel - railTop) + "px"; }
  }
  const stageTop = () => { const s = absTop - scrollY; return s > 0 ? s : Math.min(0, absTop + secH - vh - scrollY); };

  function setCard(i){
    const prev = idx; idx = i; const c = JOURNEY[i], card = $("#jcard");
    card.style.setProperty("--c", c.color);
    card.innerHTML = `<div class="jk"><span class="ck">${c.id}</span><span>${c.tag}</span><span class="jd">${c.date}</span></div>
      <h3>${c.title}</h3><div class="jorg">${esc(c.org)}</div><p>${esc(c.body)}</p>
      <div class="jtags">${c.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <button class="enter" id="jEnter">${c.future ? "Open the pending checkpoint" : "Enter checkpoint"} <span>↗</span></button>`;
    card.animate([{opacity:0, transform:"translateY(12px)"},{opacity:1, transform:"none"}], {duration:REDUCED?0:380, easing:"cubic-bezier(.2,.8,.2,1)"});
    $("#jEnter").addEventListener("click", e => { const r = e.currentTarget.getBoundingClientRect(); Portal.open(idx, {x:r.left+r.width/2, y:r.top+r.height/2}); });
    $$("#jdots button").forEach((b,k) => { b.classList.toggle("on", k === i); b.classList.toggle("done", k < i); });
    rows.forEach((r,k) => { r.classList.toggle("on", k === i); r.classList.toggle("done", k < i);
      r.querySelector(".js").innerHTML = k < i ? `<span class="ok">✓</span> saved <span class="f">${JOURNEY[k].file}</span>`
        : k === i ? `<span class="now">● training</span> <span class="f">${JOURNEY[k].file}</span>` : `○ pending`; });
    $("#jstep").textContent = c.id; $("#jloss").textContent = c.score.toFixed(2);
    if (innerWidth < 900) measure();
    if (prev !== -1 && hooks.onCheckpoint) hooks.onCheckpoint(c, i);
  }
  let play = {state:"idle", k:0, t:0}, manual = null;
  function goto(i){ manual = i; play.state = "done"; }
  function replay(){ manual = null; idx = -1; prog = 0; play = {state:"run", k:0, t:0}; }
  $("#jReplay").addEventListener("click", replay);

  /* ---------- loop ---------- */
  function update(dt){
    const sy = scrollY; visible = sy + vh > absTop && sy < absTop + secH;
    if (!visible) return;
    if (play.state === "idle" && absTop - sy < vh*.45) play = {state:"run", k:0, t:0};
    let target = prog;
    if (manual !== null) target = manual;
    else if (play.state === "run"){ target = play.k; play.t += dt;
      if (play.t > 1.5){ play.t = 0; if (play.k < N-2) play.k++; else play.state = "done"; } }
    prog += clamp(target - prog, -dt*2.2, dt*2.2);
    const i = clamp(Math.round(prog), 0, N-1);
    if (i !== idx && Math.abs(prog - i) < .08) setCard(i);
    if (idx < 0) setCard(0);
  }
  function render(){
    if (!visible || !rowY.length) return;
    const a = Math.floor(prog), f = prog - a, y0 = rowY[a].rel, y1 = rowY[Math.min(N-1, a+1)].rel;
    const px = Math.round(y0 + (y1 - y0)*f - railTop);
    if (px !== fillPx){ fillPx = px; fill.style.height = Math.max(0, px) + "px"; }
  }

  function point(){ if (!visible || idx < 0 || !rowY[idx]) return null; return {x:rowX, y:stageTop() + rowY[idx].y, color:JOURNEY[idx].color}; }
  return { measure, resize:measure, update, render, point, goto, hooks, get idx(){ return idx; } };
})();
