"use strict";

const icons = {
  pencil: '<path d="m14 5 5 5M5 19l4-.8L20 7a2.1 2.1 0 0 0-3-3L6 15z"/>',
  book: '<path d="M12 6v14m0-14c-2-2-5-3-9-2v14c4-1 7 0 9 2 2-2 5-3 9-2V4c-4-1-7 0-9 2Z"/>',
  sparkles: '<path d="M11 3c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Zm9 11v6m-3-3h6M5 2v4M3 4h4"/>',
  paw: '<path d="M6 17c0-2 2-3 3-5 1-2 5-2 6 0 1 2 3 3 3 5s-2 3-4 2l-2-.5L10 19c-2 1-4 0-4-2Z"/><ellipse cx="4.5" cy="10" rx="1.5" ry="2"/><ellipse cx="9" cy="6.5" rx="1.5" ry="2"/><ellipse cx="15" cy="6.5" rx="1.5" ry="2"/><ellipse cx="19.5" cy="10" rx="1.5" ry="2"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18m6-18v18"/>',
  shapes: '<circle cx="9" cy="8" r="4"/><path d="m3 20 5-6 4 3 6-7m0 0h3m-3 0v3"/>',
  eraser: '<path d="m15 19 5-5a2 2 0 0 0 0-3l-6-6a2 2 0 0 0-3 0l-7 7a2 2 0 0 0 0 3l4 4h13M8 9l8 8"/>',
  width: '<path d="M4 8h16M4 15h16" /><path d="M9 15h11" stroke-width="3"/>',
  undo: '<path d="M9 6 4 11l5 5m-5-5h10a5 5 0 0 1 0 10"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  chevron: '<path d="m10 6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  bulb: '<path d="M9 19h6m-5 3h4m-5-6c0-2-3-3-3-7a6 6 0 1 1 12 0c0 4-3 5-3 7z"/>'
};

const svg = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + '</svg>';
const get = id => document.getElementById(id);
document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = svg(node.dataset.icon); });

const catRegions = {
  sittande: [110, 76, 332, 415],
  liggande: [530, 182, 466, 305],
  stracker: [1035, 65, 461, 426],
  gaende: [21, 558, 461, 407],
  boll: [535, 627, 457, 334]
};
const groups = [
  { id: "cats", entries: window.POSES.map(entry => ({
    ...entry,
    image: "kattposer.png",
    region: catRegions[entry.id],
    faceZones: faceZones[entry.id],
    shapes: constructionShapes[entry.id]
  })) },
  ...[
    ["dogs", "hund", "hundposer.png", dogLessons],
    ["rabbits", "kanin", "kaninposer.png", rabbitLessons],
    ["foxes", "rav", "ravposer.png", foxLessons],
    ["owls", "uggla", "uggleposer.png", owlLessons]
  ].map(([id, original, image, extraLessons]) => ({
    id,
    entries: [
      { ...animalLessons.find(entry => entry.id === original), image: "djurposer.png" },
      ...extraLessons.map(entry => ({ ...entry, image }))
    ]
  }))
];
const poses = groups.flatMap(group => group.entries.map(entry => ({
  ...entry,
  group: group.id,
  gesture: gestureGuides[entry.id],
  steps: [{ title: "Rörelselinje och grundformer", description: gestureGuides[entry.id].description }, ...entry.steps]
})));
const selectedByGroup = new Map(groups.map(group => [group.id, poses.find(entry => entry.group === group.id)]));
const drawings = new Map(poses.map(pose => [pose.id, []]));
drawings.set("free", []);
const constructionDrawings = new Map(poses.map(pose => [pose.id, []]));
const steps = new Map(poses.map(pose => [pose.id, 0]));
const completed = new Set();
const progressKey = "skissklubben.completed.v1";
try {
  const saved = JSON.parse(localStorage.getItem(progressKey) || "[]");
  if (Array.isArray(saved)) saved.forEach(id => completed.add(id));
} catch { /* Continue when local storage is unavailable. */ }

const board = get("drawing");
const visible = board.getContext("2d");
const inkLayer = document.createElement("canvas");
const ink = inkLayer.getContext("2d");
const reference = get("reference");
const poseList = get("pose-list");
const groupButtons = [...document.querySelectorAll("[data-lesson-group]")];
const poseButtons = new Map();
const paper = get("paper");
const swatches = [...document.querySelectorAll(".swatch")];
const customColor = get("custom-color");
const featuredAnimal = get("featured-animal");
const lessonContours = new Map();
const artworkByPose = new Map();
const contourErrors = new Set();
const requestedAtlases = new Set();
let showFinished = false;
let pose = poses[0];
let mode = "learn";
let guide = false;
let support = "none";
let constructionDetails = false;
let gridSpacing = 40;
let tool = "pen";
let color = swatches[0].dataset.color;
let active = null;
let pointer = null;
let frame = 0;
const currentStep = () => steps.get(pose.id);
const isConstructionStep = () => mode === "learn" && currentStep() === 0;
const currentStrokes = () => isConstructionStep()
  ? constructionDrawings.get(pose.id)
  : drawings.get(mode === "free" ? "free" : pose.id);
const constructionUnderlay = () => mode === "learn" && currentStep() > 0 && currentStep() < pose.steps.length - 1
  ? constructionDrawings.get(pose.id)
  : null;

function drawPose(canvas, entry, step) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(canvas.width / 320, canvas.height / 260);
  entry.draw(ctx, step);
  ctx.restore();
}

function fitIllustration(region, boxWidth, boxHeight, fill) {
  const [, , width, height] = region;
  const scale = fill * Math.min(boxWidth / width, boxHeight / height);
  return [(boxWidth - width * scale) / 2, (boxHeight - height * scale) / 2, scale];
}

function paintIllustration(context, entry, boxWidth, boxHeight, fill) {
  const [x, y, width, height] = entry.region;
  const [left, top, scale] = fitIllustration(entry.region, boxWidth, boxHeight, fill);
  context.drawImage(artworkByPose.get(entry.id), x, y, width, height, left, top, width * scale, height * scale);
}

function drawIllustration(canvas, entry, fill) {
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  paintIllustration(context, entry, canvas.width, canvas.height, fill);
}

function paintLessonStep(context, entry, step) {
  if (step === 0) {
    paintConstruction(context, entry);
    return true;
  }
  if (step === entry.steps.length - 1 && artworkByPose.has(entry.id)) {
    paintIllustration(context, entry, 320, 260, .92);
    return true;
  }
  const layer = lessonContours.get(entry.id)?.[step - 1];
  if (!layer) return false;
  const [left, top, scale] = fitIllustration(entry.region, 320, 260, .92);
  context.drawImage(layer, left, top, layer.width * scale, layer.height * scale);
  return true;
}

for (const entry of poses) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "pose";
  button.innerHTML = '<canvas width="160" height="130" aria-hidden="true"></canvas><span><strong></strong><small></small></span><span class="pose-end"></span>';
  button.querySelector("strong").textContent = entry.title;
  button.querySelector("small").textContent = entry.level;
  if (entry.draw) drawPose(button.querySelector("canvas"), entry, entry.steps.length - 1);
  button.addEventListener("click", () => selectPose(entry));
  poseButtons.set(entry.id, button);
  poseList.append(button);
}

function updateLibrary() {
  for (const button of groupButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lessonGroup === pose.group));
  }
  for (const entry of poses) {
    const button = poseButtons.get(entry.id);
    const done = completed.has(entry.id);
    button.hidden = entry.group !== pose.group;
    button.setAttribute("aria-pressed", String(entry === pose && mode === "learn"));
    button.classList.toggle("completed", done);
    button.querySelector(".pose-end").innerHTML = svg(done ? "check" : "chevron");
    button.setAttribute("aria-label", [entry.title, entry.level, done ? "Slutförd" : ""].filter(Boolean).join(", "));
  }
}

function renderLesson() {
  const learning = mode === "learn";
  get("learn").setAttribute("aria-pressed", String(learning));
  get("free").setAttribute("aria-pressed", String(!learning));
  get("eyebrow").textContent = learning ? "Ritverkstad" : "Eget skapande";
  get("page-title").innerHTML = learning ? "Lär dig rita ett <em>djur!</em>" : "Din egen <em>skiss!</em>";
  get("page-copy").textContent = learning
    ? "Börja med rörelsen, bygg djuret av enkla former och rita sedan konturen."
    : "Testa dina egna idéer med pennan, färgerna och suddgummit.";
  get("lesson-title").textContent = learning ? pose.title : "Fri skiss";
  const artworkReady = artworkByPose.has(pose.id);
  featuredAnimal.hidden = !learning || !artworkReady;
  if (!featuredAnimal.hidden) drawIllustration(featuredAnimal, pose, 1);
  for (const id of ["step-label", "stepper", "example", "guide", "lesson-foot"]) get(id).hidden = !learning;
  get("guide").setAttribute("aria-pressed", String(guide));
  get("guide").disabled = !isConstructionStep() && !lessonContours.has(pose.id);
  get("guide").lastChild.textContent = guide ? "Dölj mall" : "Visa mall";
  get("support-grid").setAttribute("aria-pressed", String(support === "grid"));
  get("support-shapes").setAttribute("aria-pressed", String(support === "shapes"));
  get("support-shapes").hidden = !learning;
  get("construction-details").hidden = !learning || (!isConstructionStep() && support !== "shapes");
  get("construction-details").setAttribute("aria-pressed", String(constructionDetails));
  get("grid-size").hidden = support !== "grid";
  get("drawing-title").textContent = isConstructionStep() ? "Din grundskiss" : "Din rityta";
  get("construction-note").hidden = !isConstructionStep();

  if (learning) {
    const step = currentStep();
    const total = pose.steps.length;
    get("step-label").textContent = `Steg ${step + 1} av ${total}`;
    const stepper = get("stepper");
    if (stepper.childElementCount !== total) {
      stepper.replaceChildren(...pose.steps.map((_, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "step";
        button.addEventListener("click", () => selectStep(index));
        return button;
      }));
    }
    [...stepper.children].forEach((button, index) => {
      button.classList.toggle("done", index < step);
      button.setAttribute("aria-label", `Steg ${index + 1}. ${pose.steps[index].title}`);
      if (index === step) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    const instruction = pose.steps[step];
    get("step-title").textContent = instruction.title;
    get("step-copy").textContent = instruction.description;
    get("prev").disabled = step === 0;
    const finished = step === total - 1;
    get("next").textContent = finished ? (completed.has(pose.id) ? "Klar ✓" : "Markera som klar") : "Nästa steg";
    get("next").disabled = finished && completed.has(pose.id);
    renderExample();
  }
  updateLibrary();
  updateTools();
  requestDraw();
}

function renderExample() {
  const finishedButton = get("finished-example");
  const artworkReady = artworkByPose.has(pose.id);
  const step = currentStep();
  const lastStep = step === pose.steps.length - 1;
  const finished = showFinished || lastStep;
  finishedButton.hidden = !artworkReady || lastStep;
  finishedButton.textContent = showFinished ? "Visa stegskiss" : "Visa färdig bild";
  get("example-title").textContent = finished ? "Färdig teckning"
    : step === 0 ? "Följ exemplet"
    : contourErrors.has(pose.id) ? "Ritmallen kunde inte laddas"
    : artworkReady ? "Följ exemplet" : "Laddar bild";
  reference.setAttribute("aria-label", finished
    ? "Färdig illustration av " + pose.title.toLowerCase()
    : pose.title + ", " + pose.steps[step].title);
  const surface = measureSurface(reference);
  if (reference.width !== surface.pixelWidth || reference.height !== surface.pixelHeight) {
    reference.width = surface.pixelWidth;
    reference.height = surface.pixelHeight;
  }
  const context = reference.getContext("2d");
  context.clearRect(0, 0, reference.width, reference.height);
  context.save();
  setLessonTransform(context, surface);
  const illustrated = paintLessonStep(context, pose, finished ? pose.steps.length - 1 : step);
  paintSupport(context, !finished && step === 0);
  context.restore();
  reference.classList.toggle("illustration", illustrated);
}

function selectMode(next) {
  if (next === mode) return;
  finishStroke();
  mode = next;
  renderLesson();
}

function selectPose(entry, scrollToLesson = true) {
  finishStroke();
  if (entry !== pose) constructionDetails = false;
  pose = entry;
  selectedByGroup.set(entry.group, entry);
  showFinished = false;
  mode = "learn";
  loadGroupArt(entry.group);
  renderLesson();
  if (scrollToLesson && window.matchMedia("(max-width: 750px)").matches) {
    get("lesson-title").scrollIntoView({ block: "start" });
  }
}

function selectStep(index) {
  if (index < 0 || index >= pose.steps.length) return;
  finishStroke();
  steps.set(pose.id, index);
  showFinished = false;
  renderLesson();
  if (get("next").disabled) get("prev").focus();
}

function updateTools() {
  const hasStrokes = currentStrokes().length > 0;
  get("undo").disabled = !hasStrokes;
  get("clear").disabled = !hasStrokes;
  get("save").disabled = !currentStrokes().some(stroke => stroke.kind === "pen");
  get("hint").hidden = Boolean(active || hasStrokes || constructionUnderlay()?.length || showsSupport() || (mode === "learn" && guide));
  for (const key of ["pen", "eraser"]) {
    get(key).classList.toggle("selected", tool === key);
    get(key).setAttribute("aria-pressed", String(tool === key));
  }
  const activeSwatch = swatches.find(swatch => swatch.dataset.color === color);
  customColor.classList.toggle("selected", !activeSwatch);
  for (const swatch of swatches) {
    const selected = swatch === activeSwatch;
    swatch.classList.toggle("selected", selected);
    swatch.setAttribute("aria-pressed", String(selected));
  }
}

function renderStroke(stroke) {
  ink.globalCompositeOperation = stroke.kind === "eraser" ? "destination-out" : "source-over";
  ink.strokeStyle = ink.fillStyle = stroke.color;
  ink.lineWidth = stroke.width * Math.min(board.width, board.height) / 260;
  ink.lineCap = ink.lineJoin = "round";
  const [first, ...rest] = stroke.points;
  const x = first.x * board.width;
  const y = first.y * board.height;
  ink.beginPath();
  if (rest.length === 0) {
    ink.arc(x, y, ink.lineWidth / 2, 0, 2 * Math.PI);
    ink.fill();
    return;
  }
  ink.moveTo(x, y);
  for (const point of rest) ink.lineTo(point.x * board.width, point.y * board.height);
  ink.stroke();
}

function paintSupportGrid(context) {
  context.beginPath();
  for (let x = 160 % gridSpacing; x <= 320; x += gridSpacing) {
    context.moveTo(x, 0);
    context.lineTo(x, 260);
  }
  for (let y = 130 % gridSpacing; y <= 260; y += gridSpacing) {
    context.moveTo(0, y);
    context.lineTo(320, y);
  }
  context.lineWidth = 1;
  context.strokeStyle = "#79563848";
  context.stroke();

  context.beginPath();
  context.moveTo(160, 0);
  context.lineTo(160, 260);
  context.moveTo(0, 130);
  context.lineTo(320, 130);
  context.strokeStyle = "#79563866";
  context.stroke();
}

function paintSupport(context, constructionVisible) {
  if (support === "grid") {
    paintSupportGrid(context);
  } else if (mode === "learn" && support === "shapes" && !constructionVisible) {
    paintConstruction(context, pose);
  }
}

function paintConstruction(context, entry) {
  const [left, top, scale] = fitIllustration(entry.region, 320, 260, .92);
  const { ellipses, lines } = entry.shapes;
  context.save();
  context.translate(left, top);
  context.scale(scale, scale);
  context.strokeStyle = "#365f62d0";
  context.lineWidth = 1.5 / scale;
  context.setLineDash([6 / scale, 4 / scale]);
  // The head and body come first in each lesson's oval list.
  paintConstructionEllipses(context, ellipses.slice(0, 2));
  if (constructionDetails) {
    context.strokeStyle = "#365f629f";
    context.lineWidth = 1.15 / scale;
    context.setLineDash([3 / scale, 3 / scale]);
    paintConstructionEllipses(context, ellipses.slice(2));
    for (const [[x, y], ...points] of lines) {
      context.beginPath();
      context.moveTo(x, y);
      for (const [nextX, nextY] of points) context.lineTo(nextX, nextY);
      context.stroke();
    }
  }

  const [[startX, startY], ...motionPoints] = entry.gesture.points;
  context.setLineDash([]);
  context.strokeStyle = "#bd553b";
  context.lineWidth = 2.4 / scale;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(startX, startY);
  for (let index = 0; index < motionPoints.length - 1; index++) {
    const [x, y] = motionPoints[index];
    const [nextX, nextY] = motionPoints[index + 1];
    context.quadraticCurveTo(x, y, (x + nextX) / 2, (y + nextY) / 2);
  }
  const [endX, endY] = motionPoints.at(-1);
  context.lineTo(endX, endY);
  context.stroke();
  context.restore();
}

function paintConstructionEllipses(context, ellipses) {
  for (const [x, y, rx, ry, angle = 0] of ellipses) {
    context.beginPath();
    context.ellipse(x, y, rx, ry, angle * Math.PI / 180, 0, Math.PI * 2);
    context.stroke();
  }
}

function showsSupport() {
  return support === "grid" || (mode === "learn" && support === "shapes");
}

function measureSurface(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  const density = Math.min(window.devicePixelRatio || 1, 3);
  return { width, height, pixelWidth: Math.max(1, Math.round(width * density)), pixelHeight: Math.max(1, Math.round(height * density)) };
}

function setLessonTransform(context, { width, height }) {
  const peer = context.canvas === board ? reference : board;
  const other = mode === "learn" ? peer.getBoundingClientRect() : { width, height };
  // Fit to both panels in CSS pixels, then account for each canvas's backing resolution.
  const scale = Math.min(width / 320, height / 260, other.width / 320, other.height / 260);
  context.scale(context.canvas.width / width, context.canvas.height / height);
  context.translate((width - 320 * scale) / 2, (height - 260 * scale) / 2);
  context.scale(scale, scale);
}

function renderDrawing() {
  frame = 0;
  const surface = measureSurface(board);
  const { pixelWidth: width, pixelHeight: height } = surface;
  if (board.width !== width || board.height !== height) {
    board.width = inkLayer.width = width;
    board.height = inkLayer.height = height;
  } else if (inkLayer.width !== width || inkLayer.height !== height) {
    inkLayer.width = width;
    inkLayer.height = height;
  }
  visible.clearRect(0, 0, width, height);
  const tracing = mode === "learn" && guide;
  if (tracing || showsSupport()) {
    visible.save();
    setLessonTransform(visible, surface);
    if (tracing) {
      visible.globalAlpha = currentStep() === pose.steps.length - 1 ? .29 : .46;
      paintLessonStep(visible, pose, currentStep());
      visible.globalAlpha = 1;
    }
    paintSupport(visible, tracing && isConstructionStep());
    visible.restore();
  }
  const draft = constructionUnderlay();
  if (draft?.length) {
    renderInk(draft);
    visible.save();
    visible.globalAlpha = .24;
    visible.drawImage(inkLayer, 0, 0);
    visible.restore();
  }
  renderInk(currentStrokes());
  if (active) renderStroke(active);
  visible.drawImage(inkLayer, 0, 0);
}

function renderInk(strokes) {
  ink.clearRect(0, 0, inkLayer.width, inkLayer.height);
  for (const stroke of strokes) renderStroke(stroke);
}

function requestDraw() {
  if (!frame) frame = requestAnimationFrame(renderDrawing);
}

function addPoint(event) {
  const rect = board.getBoundingClientRect();
  active.points.push({ x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height });
}

function finishStroke() {
  if (!active) return;
  currentStrokes().push(active);
  active = null;
  const released = pointer;
  pointer = null;
  if (board.hasPointerCapture(released)) board.releasePointerCapture(released);
  updateTools();
  requestDraw();
}

board.addEventListener("pointerdown", event => {
  if (active || event.button !== 0 || (tool === "eraser" && !currentStrokes().length)) return;
  pointer = event.pointerId;
  board.setPointerCapture(pointer);
  const width = Number(get("size").value);
  active = { kind: tool, color, width: tool === "eraser" ? width * 2.5 : width, points: [] };
  addPoint(event);
  updateTools();
  requestDraw();
});
board.addEventListener("pointermove", event => {
  if (!active || event.pointerId !== pointer) return;
  const samples = event.getCoalescedEvents?.();
  for (const sample of samples?.length ? samples : [event]) addPoint(sample);
  requestDraw();
});
board.addEventListener("pointerup", event => {
  if (event.pointerId === pointer) finishStroke();
});
for (const eventName of ["pointercancel", "lostpointercapture"]) {
  board.addEventListener(eventName, event => {
    if (event.pointerId === pointer) finishStroke();
  });
}

function undo() {
  finishStroke();
  currentStrokes().pop();
  updateTools();
  requestDraw();
}

get("learn").addEventListener("click", () => selectMode("learn"));
get("free").addEventListener("click", () => selectMode("free"));
for (const button of groupButtons) {
  button.addEventListener("click", () => {
    const entry = selectedByGroup.get(button.dataset.lessonGroup);
    if (entry !== pose || mode !== "learn") selectPose(entry, false);
  });
}
get("guide").addEventListener("click", () => { guide = !guide; renderLesson(); });
for (const [button, option] of [["support-grid", "grid"], ["support-shapes", "shapes"]]) {
  get(button).addEventListener("click", () => {
    support = support === option ? "none" : option;
    renderLesson();
  });
}
get("construction-details").addEventListener("click", () => {
  constructionDetails = !constructionDetails;
  if (constructionDetails && isConstructionStep()) {
    showFinished = false;
    if (support !== "shapes") guide = true;
  }
  renderLesson();
});
get("grid-size").addEventListener("change", event => {
  const spacing = Number(event.currentTarget.value);
  if (![20, 40, 80].includes(spacing)) return;
  gridSpacing = spacing;
  renderLesson();
});
get("finished-example").addEventListener("click", () => {
  showFinished = !showFinished;
  renderExample();
});
get("prev").addEventListener("click", () => selectStep(currentStep() - 1));
get("next").addEventListener("click", () => {
  if (currentStep() < pose.steps.length - 1) {
    selectStep(currentStep() + 1);
    return;
  }
  completed.add(pose.id);
  try { localStorage.setItem(progressKey, JSON.stringify([...completed])); } catch {}
  get("status").textContent = pose.title + " är markerad som klar.";
  renderLesson();
  get("prev").focus();
});
for (const key of ["pen", "eraser"]) get(key).addEventListener("click", () => { tool = key; updateTools(); });
function selectColor(value) {
  color = value;
  customColor.value = value;
  tool = "pen";
  updateTools();
}
for (const swatch of swatches) swatch.addEventListener("click", () => selectColor(swatch.dataset.color));
customColor.addEventListener("input", () => selectColor(customColor.value));
get("undo").addEventListener("click", undo);
get("clear").addEventListener("click", () => {
  if (!window.confirm(isConstructionStep() ? "Vill du rensa grundskissen?" : "Vill du rensa den här teckningen?")) return;
  finishStroke();
  currentStrokes().length = 0;
  updateTools();
  requestDraw();
});
get("save").addEventListener("click", () => {
  finishStroke();
  if (frame) cancelAnimationFrame(frame);
  renderDrawing();
  const file = document.createElement("canvas");
  file.width = board.width;
  file.height = board.height;
  const output = file.getContext("2d");
  output.fillStyle = "#fffefd";
  output.fillRect(0, 0, file.width, file.height);
  output.drawImage(inkLayer, 0, 0);
  const suffix = isConstructionStep() ? "-grundskiss.png" : ".png";
  const name = "skissklubben-" + (mode === "learn" ? pose.id : "fri-skiss") + suffix;
  file.toBlob(blob => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === "z" && currentStrokes().length) {
    event.preventDefault();
    undo();
  }
});
const canvasLayout = new ResizeObserver(() => {
  if (mode === "learn") renderExample();
  requestDraw();
});
canvasLayout.observe(paper);
canvasLayout.observe(reference.parentElement);
function loadGroupArt(group) {
  for (const entry of poses) {
    if (entry.group === group && !requestedAtlases.has(entry.image)) loadAtlas(entry.image);
  }
}

function loadAtlas(source) {
  requestedAtlases.add(source);
  const entries = poses.filter(entry => entry.image === source);
  const artwork = new Image();
  artwork.addEventListener("load", () => {
    for (const entry of entries) {
      artworkByPose.set(entry.id, artwork);
      try {
        lessonContours.set(entry.id, makeContourLayers(artwork, entry.region, entry.faceZones));
      } catch {
        contourErrors.add(entry.id);
      }
      const thumbnail = poseButtons.get(entry.id).querySelector("canvas");
      thumbnail.classList.add("illustration");
      drawIllustration(thumbnail, entry, 1);
    }
    renderLesson();
  });
  artwork.addEventListener("error", () => {
    for (const entry of entries) contourErrors.add(entry.id);
    renderLesson();
  });
  artwork.src = source;
}
loadGroupArt(pose.group);
renderLesson();
