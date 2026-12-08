// Senthil Nathan: Concept 03 Swiss Grid Interactive Node Tile & Typed Statement
(function () {
  var liveTile = document.getElementById("sn-live-tile");
  var tileMeta = document.getElementById("sn-tile-meta");
  var tileRole = document.getElementById("sn-tile-role");
  var typedBody = document.getElementById("sn-hero-typed");

  var TILE_STAGES = [
    { tone: "white", meta: "/ SENTHIL", role: "Product" },
    { tone: "cobalt", meta: "/ WORKFLOWS", role: "UX & UI" },
    { tone: "dark", meta: "/ PROTOTYPES", role: "AI_Code" },
    { tone: "lime", meta: "/ BRAND CRAFT", role: "Design" }
  ];
  var tileIdx = 0;
  var tileCycleTimer = null;

  function renderTile(idx) {
    if (!liveTile || !tileMeta || !tileRole) return;
    var stage = TILE_STAGES[idx % TILE_STAGES.length];
    liveTile.setAttribute("data-tone", stage.tone);
    tileMeta.textContent = stage.meta;
    tileRole.innerHTML = '<span class="hero-tile__caret">_</span>';
    var word = stage.role;
    var k = 0;
    clearInterval(liveTile._typeTimer);
    liveTile._typeTimer = setInterval(function () {
      k++;
      tileRole.innerHTML = word.slice(0, k) + '<span class="hero-tile__caret">_</span>';
      if (k >= word.length) clearInterval(liveTile._typeTimer);
    }, 55);
  }

  function startTileCycle() {
    clearInterval(tileCycleTimer);
    tileCycleTimer = setInterval(function () {
      tileIdx = (tileIdx + 1) % TILE_STAGES.length;
      renderTile(tileIdx);
    }, 3000);
  }

  if (liveTile) {
    renderTile(0);
    startTileCycle();
    liveTile.addEventListener("click", function () {
      tileIdx = (tileIdx + 1) % TILE_STAGES.length;
      renderTile(tileIdx);
      startTileCycle();
    });
  }

  var BODY_LINE = "I design apps and brand identities, and use AI to help ship what I design.";
  if (typedBody) {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      typedBody.textContent = BODY_LINE;
    } else {
      typedBody.textContent = "";
      var i = 0;
      var bodyTimer = setInterval(function () {
        i++;
        typedBody.textContent = BODY_LINE.slice(0, i);
        if (i >= BODY_LINE.length) clearInterval(bodyTimer);
      }, 24);
    }
  }
})();
