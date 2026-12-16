// Case Study Hydration
document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(window.location.search);
  var slug = params.get("case") || window.location.pathname.match(/^\/case\/([^/]+)/)?.[1];
  if (!slug || !CASES_DATA[slug]) { window.location.href = "index.html"; return; }

  var data = CASES_DATA[slug];
  const ledgerlyStory = ['ledgerly','skt-billing'].includes(slug) && window.storyPreview;
  if (ledgerlyStory) {
    document.body.classList.add('ledgerly-story');
    data.img = 'images/projects/ledgerly/cover.svg';
    data.heroCaption = '';
    data.leadQuestion = 'Where did the 110 kg on this invoice come from?';
    data.subtitle = 'Two rolls of fabric, one weighing 65 kg and the other 45 kg. By the time the customer sees the invoice, those rolls share a page with work from several delivery challans.';
  }
  const looplyStory = slug === 'looply' && window.storyPreview;
  if (looplyStory) {
    document.body.classList.add('looply-story');
    data.img = 'images/projects/looply/cover.svg';
    data.heroCaption = '';
    data.subtitle = 'During college placements, I took timed tests because I had to. Meanwhile, I kept going back to Duolingo for years without anyone asking me to. I still can’t speak much Spanish. But I kept wondering what made me go back.';
  }
  const haloStory = slug === 'halo' && window.storyPreview;
  if (haloStory) {
    document.body.classList.add('halo-story');
    data.img = 'images/projects/halo/cover.svg';
    data.heroAlt = 'Halo conversation, interview check-in and library';
    data.heroBg = '#f8f8f8';
    data.heroCaption = '';
    data.leadQuestion = 'How did the interview go?';
    data.subtitle = 'Harvey closes his laptop. He’s been rehearsing answers all week. Now someone’s asking how it went, and the most honest answer he has is “I don’t know.”';
  }
  const circleStory = slug === 'circle' && window.storyPreview;
  if (circleStory) {
    document.body.classList.add('circle-story');
    data.img = 'images/projects/circle/cover.svg';
    data.heroAlt = 'Circle UPI payment screens with Kin';
    data.heroCaption = '';
    data.leadQuestion = data.leadQuestion.replace('₹','₹\u00a0');
  }
  const otimeStory = slug === 'otime' && window.storyPreview;
  if (otimeStory) {
    document.body.classList.add('otime-story');
    data.img = 'images/projects/otime/cover-clean.svg';
    data.heroAlt = 'Otime supervisor app for school transport operations';
    data.heroCaption = '';
  }
  const herohStory = slug === 'heroh' && window.storyPreview;
  if (herohStory) {
    document.body.classList.add('heroh-story');
    data.img = "images/projects/heroh/cover-clean.svg";
    data.heroAlt = "Heroh school transport driver app";
    data.heroCaption = '';
  }
  if (slug === "amends") {
    data.meta.role = 'Product design, UX Design, interaction design & AI-assisted dev';
    data.img = "images/projects/amends/hero.webp";
    data.heroAlt = "Amends daily spending allowance, Home and purchase simulator";
    data.sections[5].examples[0] = ["simulate.webp", "₹4,566 · Simulate an expense"];
    if (params.get("type") === "plex") document.body.classList.add("plex-preview");
    document.getElementById("meta-team").parentElement.remove();
    data.sections[2].closing[0] = "I designed how card recommendations appear in the simulator. I kept the financial impact first and placed the optional merchant input inside the recommendation block.";
    data.sections[7].text[0] = "We used AI-assisted development to build and iterate on Amends in React Native and Kotlin. I tested the interactions on physical Android devices and caught issues I’d missed in Figma.";
    data.sections[8].text[0] = "Amends reached Android closed testing. We tested the financial logic, transaction handling and interactions across the build.";
  }
  document.title = data.title.replace(/\.$/, "") + " \u2022 Senthil Nathan";

  var heroImg = document.getElementById("case-hero-img");
  var heroFrame = heroImg ? heroImg.parentElement : null;
  if (data.heroScreens && data.heroScreens.length && heroFrame) {
    heroFrame.className = "case-screens-panel";
    heroFrame.style.margin = "0 0 28px";
    heroFrame.innerHTML = "";
    data.heroScreens.forEach(function (src) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = data.title;
      heroFrame.appendChild(img);
    });
  } else if (heroImg && data.img) {
    heroImg.src = data.img;
    heroImg.alt = data.heroAlt || data.heroCaption || "Product interface showcase";
    if (heroFrame && data.heroPhone) {
      heroFrame.classList.add("case-hero-frame--phone");
    }
    if (heroFrame && data.heroBg && !window.storyPreview) {
      heroFrame.style.width = "fit-content";
      heroFrame.style.maxWidth = "100%";
      heroFrame.style.marginLeft = "auto";
      heroFrame.style.marginRight = "auto";
      heroFrame.style.background = data.heroBg;
      heroImg.style.width = "auto";
      heroImg.style.maxWidth = "100%";
      heroImg.style.maxHeight = "640px";
    }
  }
  if (heroFrame && data.heroCaption) {
    var hCap = document.createElement("p");
    hCap.className = "case-hero-caption";
    hCap.textContent = data.heroCaption;
    heroFrame.insertAdjacentElement("afterend", hCap);
  }

  if (slug === "amends" || herohStory || otimeStory || circleStory || haloStory || looplyStory || ledgerlyStory) {
    document.body.classList.add("amends-study");
    document.getElementById("case-subtitle").before(heroFrame);
  }
  var title = document.getElementById("case-title");
  var leadQ = document.getElementById("case-lead-question");
  var sub = document.getElementById("case-subtitle");
  var live = document.getElementById("case-live-btn");
  if (title) title.textContent = data.title;
  if (leadQ && data.leadQuestion) { leadQ.textContent = data.leadQuestion; leadQ.hidden = false; }
  if (sub) sub.textContent = data.subtitle;
  if (live && data.liveUrl) { live.href = data.liveUrl; live.hidden = false; }

  [["role", "Role"], ["team", "Collaborator"], ["timeline", "Scope"], ["category", "Status"]].forEach(function (pair) {
    var k = pair[0];
    var el = document.getElementById("meta-" + k);
    if (el) {
      el.textContent = data.meta[k];
      if (data.metaLabels && data.metaLabels[k] && el.previousElementSibling) {
        el.previousElementSibling.textContent = data.metaLabels[k];
      }
    }
  });

  if (ledgerlyStory || looplyStory || haloStory || circleStory || otimeStory || herohStory || (slug === "amends" && window.storyPreview)) {
    document.body.classList.add("story-edition");
    data.sections = ledgerlyStory ? window.ledgerlyStory(data) : looplyStory ? window.looplyStory(data) : haloStory ? window.haloStory(data) : circleStory ? window.circleStory(data) : otimeStory ? window.otimeStory(data) : herohStory ? window.herohStory(data) : window.amendsStory(data);
  }
  var secWrap = document.getElementById("case-sections");
  var railWrap = document.getElementById("case-rail");
  var railLinks = [];
  data.sections.forEach(function (s, i) {
    var sec = document.createElement("section");
    sec.id = "sec-" + i;
    sec.className = "case-swiss-sec";

    var head = document.createElement("div");
    head.className = "case-swiss-head";
    var numEl = document.createElement("span");
    numEl.className = "case-swiss-num";
    var parts = String(s.title || "").split(" · ");
    var secCode = parts.length > 1 ? parts[0] : String(i + 1).padStart(2, "0");
    numEl.textContent = secCode + " · " + (s.railLabel || "SECTION");
    var h2 = document.createElement("h2");
    h2.className = "case-section-title";
    h2.textContent = s.shortTitle || (parts.length > 1 ? parts.slice(1).join(" · ") : s.title);
    head.appendChild(numEl);
    head.appendChild(h2);
    sec.appendChild(head);

    var body = document.createElement("div");
    body.className = "case-swiss-body";

    var paras = Array.isArray(s.text) ? s.text : String(s.text || "").split("\n\n");
    paras.forEach(function (pText) {
      if (!pText) return;
      var p = document.createElement("p");
      p.className = "case-section-text";
      p.textContent = pText;
      body.appendChild(p);
    });

    if (s.bullets && s.bullets.length) {
      var ul = document.createElement("ul");
      ul.className = "case-section-list";
      ul.style.cssText = "margin: 16px 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; color: var(--ink-2); font-size: 16px; line-height: 1.65;";
      s.bullets.forEach(function (b) {
        var li = document.createElement("li");
        if (typeof b === "string") {
          li.textContent = b;
        } else {
          var strong = document.createElement("strong");
          strong.style.color = "var(--ink-1)";
          strong.textContent = b.label + " ";
          li.appendChild(strong);
          li.appendChild(document.createTextNode(b.text));
        }
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }

    if (s.ruledList && s.ruledList.length) {
      var list = document.createElement("div");
      list.className = "case-ruled-list";
      s.ruledList.forEach(function (item, idx) {
        var row = document.createElement("div");
        row.className = "case-ruled-row";
        row.innerHTML = '<span class="case-ruled-num"></span><div class="case-ruled-title"></div><div class="case-ruled-desc"></div>';
        row.querySelector(".case-ruled-num").textContent = item.num || String(idx + 1).padStart(2, "0");
        row.querySelector(".case-ruled-title").textContent = item.title;
        row.querySelector(".case-ruled-desc").textContent = item.desc;
        list.appendChild(row);
      });
      body.appendChild(list);
    }

    if (s.decisionTable && s.decisionTable.length) {
      var tbl = document.createElement("div");
      tbl.className = "case-decision-table";
      s.decisionTable.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "case-decision-row";
        var badge = document.createElement("span");
        badge.className = "case-badge " + (item.status === "CHOSEN" ? "case-badge--chosen" : "case-badge--rejected");
        badge.textContent = item.status;
        var titleEl = document.createElement("div");
        titleEl.className = "case-ruled-title";
        titleEl.textContent = item.title;
        var descEl = document.createElement("div");
        descEl.className = "case-ruled-desc";
        descEl.textContent = item.desc;
        row.appendChild(badge);
        row.appendChild(titleEl);
        row.appendChild(descEl);
        tbl.appendChild(row);
      });
      body.appendChild(tbl);
    }

    if (s.featureGrid && s.featureGrid.length) {
      var grid = document.createElement("div");
      grid.className = "case-feature-grid";
      s.featureGrid.forEach(function (item, idx) {
        var card = document.createElement("div");
        card.className = "case-feature-card";
        card.innerHTML = '<span class="case-feature-num"></span><h3 class="case-feature-title"></h3><p class="case-feature-desc"></p>';
        card.querySelector(".case-feature-num").textContent = item.num || String(idx + 1).padStart(2, "0");
        card.querySelector(".case-feature-title").textContent = item.title;
        card.querySelector(".case-feature-desc").textContent = item.desc;
        grid.appendChild(card);
      });
      body.appendChild(grid);
    }

    function appendCopy(item) {
      var node = document.createElement(item.heading ? "h3" : "p");
      if (!item.heading) node.className = "case-section-text";
      node.textContent = item.heading || item;
      body.appendChild(node);
    }
    function makeFigure(example, caption) {
      var fig = document.createElement("figure");
      var frame = document.createElement("div");
      var image = new Image();
      image.src = "images/projects/amends/" + example[0];
      image.alt = example[1];
      frame.appendChild(image);
      fig.appendChild(frame);
      if (caption) {
        var label = document.createElement("figcaption");
        label.textContent = example[1];
        fig.appendChild(label);
      }
      return fig;
    }
    if (s.examples) {
      var plans = document.createElement("div");
      plans.className = "plans";
      s.examples.forEach(function (example) { plans.appendChild(makeFigure(example, true)); });
      body.appendChild(plans);
      appendCopy({heading: s.subheading});
      appendCopy(s.intro);
    }

    if (s.table && s.table.headers && s.table.rows) {
      var ctbl = document.createElement("table");
      ctbl.className = "case-compare-table" + (s.table.prose ? " case-compare-table--prose" : "");
      var thead = document.createElement("thead");
      var htr = document.createElement("tr");
      s.table.headers.forEach(function (h) {
        var th = document.createElement("th");
        th.textContent = h;
        htr.appendChild(th);
      });
      thead.appendChild(htr);
      ctbl.appendChild(thead);
      var tbody = document.createElement("tbody");
      s.table.rows.forEach(function (r) {
        var tr = document.createElement("tr");
        r.forEach(function (cell) {
          var td = document.createElement("td");
          td.textContent = cell;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      ctbl.appendChild(tbody);
      body.appendChild(ctbl);
    }

    if (s.cropBox) {
      var cbFig = document.createElement("figure");
      cbFig.style.cssText = "margin: 24px 0 0;";
      var cbCard = document.createElement("div");
      cbCard.className = "case-crop-card";
      var cbBox = document.createElement("div");
      cbBox.className = "case-crop-box";
      var cbImg = document.createElement("img");
      cbImg.src = s.cropBox;
      cbImg.alt = s.cropAlt || s.caption || "Focused interface view";
      if (s.cropPos) cbImg.style.objectPosition = s.cropPos;
      cbBox.appendChild(cbImg);
      cbCard.appendChild(cbBox);
      cbFig.appendChild(cbCard);
      if (s.caption) {
        var cbCap = document.createElement("figcaption");
        cbCap.textContent = s.caption;
        cbCap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);";
        cbFig.appendChild(cbCap);
      }
      body.appendChild(cbFig);
    }

    if (s.compareCrops && s.compareCrops.length) {
      var cmpFig = document.createElement("figure");
      cmpFig.style.cssText = "margin: 24px 0 0;";
      var cmpWrap = document.createElement("div");
      cmpWrap.className = "case-crop-compare";
      s.compareCrops.forEach(function (item) {
        var col = document.createElement("div");
        col.className = "case-crop-compare-col";
        if (item.label) {
          var lbl = document.createElement("span");
          lbl.className = "case-crop-compare-lbl";
          lbl.textContent = item.label;
          col.appendChild(lbl);
        }
        var box = document.createElement("div");
        box.className = "case-crop-box" + (item.full ? " case-crop-box--full" : "");
        var img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || item.label || s.caption || "Interface comparison";
        if (item.pos) img.style.objectPosition = item.pos;
        box.appendChild(img);
        col.appendChild(box);
        cmpWrap.appendChild(col);
      });
      cmpFig.appendChild(cmpWrap);
      if (s.caption) {
        var cmpCap = document.createElement("figcaption");
        cmpCap.textContent = s.caption;
        cmpCap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);";
        cmpFig.appendChild(cmpCap);
      }
      body.appendChild(cmpFig);
    }

    if (s.cropScreen || s.singleScreen) {
      var sFig = document.createElement("figure");
      sFig.style.cssText = "margin: 24px 0 0;";
      var sBox = document.createElement("div");
      sBox.className = s.cropScreen ? ("case-crop-card" + (s.cropClean ? " case-crop-card--clean" : "") + (s.cropWide ? " case-crop-card--wide" : "") + (s.expandable ? " case-crop-card--expandable" : "")) : "case-single-screen";
      var sImg = document.createElement("img");
      sImg.src = s.cropScreen || s.singleScreen;
      sImg.alt = s.singleScreenAlt || s.cropAlt || s.caption || "Product interface view";
      sBox.appendChild(sImg);
      if (s.expandable) {
        var expBtn = document.createElement("button");
        expBtn.type = "button";
        expBtn.className = "case-expand-btn";
        expBtn.textContent = "Expand";
        expBtn.setAttribute("aria-label", "Expand " + sImg.alt);
        sBox.appendChild(expBtn);

        var openLightbox = function () {
          var lb = document.getElementById("case-lightbox");
          if (!lb) {
            lb = document.createElement("div");
            lb.id = "case-lightbox";
            lb.className = "case-lightbox";
            lb.setAttribute("role", "dialog");
            lb.setAttribute("aria-modal", "true");
            lb.setAttribute("aria-label", "Expanded figure");
            lb.innerHTML = '<div class="case-lightbox-dialog"><button type="button" class="case-lightbox-close" aria-label="Close expanded view">Close</button><img class="case-lightbox-img" alt=""><p class="case-lightbox-cap"></p></div>';
            document.body.appendChild(lb);
            var closeLb = function () {
              lb.hidden = true;
              document.body.style.overflow = "";
            };
            lb.querySelector(".case-lightbox-close").addEventListener("click", closeLb);
            lb.addEventListener("click", function (e) {
              if (e.target === lb) closeLb();
            });
            document.addEventListener("keydown", function (e) {
              if (e.key === "Escape" && !lb.hidden) closeLb();
            });
          }
          var lbImg = lb.querySelector(".case-lightbox-img");
          var lbCap = lb.querySelector(".case-lightbox-cap");
          lbImg.src = sImg.src;
          lbImg.alt = sImg.alt;
          lbCap.textContent = s.caption || "";
          lbCap.hidden = !s.caption;
          lb.hidden = false;
          document.body.style.overflow = "hidden";
          lb.querySelector(".case-lightbox-close").focus();
        };
        expBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          openLightbox();
        });
        sImg.addEventListener("click", openLightbox);
      }
      sFig.appendChild(sBox);
      if (s.caption) {
        var sCap = document.createElement("figcaption");
        sCap.textContent = s.caption;
        sCap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);" + (s.singleScreen ? " text-align: center;" : "");
        sFig.appendChild(sCap);
      }
      body.appendChild(sFig);
    }

    if (s.flowDiagram && s.flowDiagram.length) {
      var fWrap = document.createElement("div");
      fWrap.className = "case-flow-diagram";
      s.flowDiagram.forEach(function (step, idx) {
        var card = document.createElement("div");
        card.className = "case-flow-step";
        card.innerHTML = '<span class="case-flow-step-num"></span><h3 class="case-flow-step-title"></h3><p class="case-flow-step-desc"></p>';
        card.querySelector(".case-flow-step-num").textContent = step.step || ("STEP 0" + (idx + 1));
        card.querySelector(".case-flow-step-title").textContent = step.title;
        card.querySelector(".case-flow-step-desc").textContent = step.desc;
        fWrap.appendChild(card);
      });
      body.appendChild(fWrap);
    }

    if (s.screens && s.screens.length) {
      var figWrap = document.createElement("figure");
      figWrap.style.cssText = "margin: 24px 0 0;";
      var panel = document.createElement("div");
      panel.className = "case-screens-panel" + (s.screens.length === 2 ? " case-screens-panel--2up" : "");
      s.screens.forEach(function (entry, sIdx) {
        var simg = document.createElement("img");
        var slotClass = "";
        if (typeof entry === "string") {
          simg.src = entry;
          simg.alt = (s.alts && s.alts[sIdx]) || s.caption || "Product interface screen";
        } else {
          simg.src = entry.src;
          simg.alt = entry.alt || s.caption || "Product interface screen";
          if (entry.trimCanvas) slotClass = "case-screen-slot case-screen-slot--trim";
          else if (entry.slot) slotClass = "case-screen-slot";
        }
        if (slotClass) {
          var slot = document.createElement("div");
          slot.className = slotClass;
          slot.appendChild(simg);
          panel.appendChild(slot);
        } else {
          panel.appendChild(simg);
        }
      });
      figWrap.appendChild(panel);
      if (s.caption) {
        var scap = document.createElement("figcaption");
        scap.textContent = s.caption;
        scap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);" + (s.screens.length === 2 ? " text-align: center;" : "");
        figWrap.appendChild(scap);
      }
      body.appendChild(figWrap);
    }

    if (s.researchCard) {
      var rFig = document.createElement("figure");
      rFig.style.cssText = "margin: 24px 0 0;";
      var rCard = document.createElement("div");
      rCard.className = "case-research-card";
      var rStats = document.createElement("div");
      rStats.className = "case-research-stats";
      (s.researchCard.findings || []).forEach(function (f) {
        var box = document.createElement("div");
        box.className = "case-research-stat";
        var num = document.createElement("strong");
        num.className = "case-research-num";
        num.textContent = f.stat;
        var p = document.createElement("p");
        p.textContent = f.desc;
        var m = document.createElement("span");
        m.className = "case-research-meta";
        m.textContent = f.count;
        box.appendChild(num);
        box.appendChild(p);
        box.appendChild(m);
        rStats.appendChild(box);
      });
      rCard.appendChild(rStats);
      if (s.researchCard.quote) {
        var q = document.createElement("blockquote");
        q.className = "case-research-quote";
        q.textContent = s.researchCard.quote;
        if (s.researchCard.quoteMeta) {
          var qm = document.createElement("span");
          qm.textContent = s.researchCard.quoteMeta;
          q.appendChild(qm);
        }
        rCard.appendChild(q);
      }
      rFig.appendChild(rCard);
      if (s.caption) {
        var rCap = document.createElement("figcaption");
        rCap.textContent = s.caption;
        rCap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);";
        rFig.appendChild(rCap);
      }
      body.appendChild(rFig);
    }

    if (s.wideGrid && s.wideGrid.length) {
      var wgFig = document.createElement("figure");
      wgFig.style.cssText = "margin: 24px 0 0;";
      var wg = document.createElement("div");
      wg.className = "case-wide-grid" + (s.wideGridNatural ? " case-wide-grid--natural" : "");
      s.wideGrid.forEach(function (entry) {
        var wimg = document.createElement("img");
        wimg.src = entry.src;
        wimg.alt = entry.alt || s.caption || "Product showcase";
        wg.appendChild(wimg);
      });
      wgFig.appendChild(wg);
      if (s.caption) {
        var wgCap = document.createElement("figcaption");
        wgCap.textContent = s.caption;
        wgCap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);";
        wgFig.appendChild(wgCap);
      }
      body.appendChild(wgFig);
    }

    if (s.carousel && s.carousel.length) {
      var cItems = s.carousel;
      var cWrap = document.createElement("div");
      cWrap.className = "case-carousel";
      cWrap.setAttribute("role", "region");
      cWrap.setAttribute("aria-roledescription", "carousel");
      cWrap.setAttribute("aria-label", s.railLabel ? (s.railLabel + " showcase") : "Identity showcase");

      var viewport = document.createElement("div");
      viewport.className = "case-carousel-viewport";
      var track = document.createElement("div");
      track.className = "case-carousel-track";

      cItems.forEach(function (entry) {
        var slide = document.createElement("figure");
        slide.className = "case-carousel-slide";
        var media = document.createElement("div");
        media.className = "case-carousel-media" + (entry.fit === "contain" ? " case-carousel-media--contain" : "");
        var cimg = document.createElement("img");
        cimg.src = entry.src;
        cimg.alt = entry.alt || entry.caption || "Brand identity asset";
        media.appendChild(cimg);
        slide.appendChild(media);
        if (entry.caption) {
          var scap = document.createElement("figcaption");
          scap.className = "case-carousel-slide-cap";
          scap.textContent = entry.caption;
          slide.appendChild(scap);
        }
        track.appendChild(slide);
      });

      viewport.appendChild(track);
      cWrap.appendChild(viewport);

      var bar = document.createElement("div");
      bar.className = "case-carousel-bar";
      var statusEl = document.createElement("span");
      statusEl.className = "case-carousel-status";
      statusEl.setAttribute("aria-live", "polite");

      var controls = document.createElement("div");
      controls.className = "case-carousel-controls";

      var prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "case-carousel-btn";
      prevBtn.textContent = "Prev";
      prevBtn.setAttribute("aria-label", "Previous slide");

      var pauseBtn = document.createElement("button");
      pauseBtn.type = "button";
      pauseBtn.className = "case-carousel-btn";

      var nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "case-carousel-btn";
      nextBtn.textContent = "Next";
      nextBtn.setAttribute("aria-label", "Next slide");

      controls.appendChild(prevBtn);
      controls.appendChild(pauseBtn);
      controls.appendChild(nextBtn);
      bar.appendChild(statusEl);
      bar.appendChild(controls);
      cWrap.appendChild(bar);
      body.appendChild(cWrap);

      (function initCarousel() {
        var desktopMQ = window.matchMedia("(min-width: 720px)");
        var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
        var index = 0;
        var userPaused = reducedMQ.matches;
        var isHovered = false;
        var isFocused = false;
        var isInView = false;
        var timer = null;

        function perView() {
          return desktopMQ.matches ? 2 : 1;
        }
        function maxIndex() {
          return Math.max(0, cItems.length - perView());
        }
        function formatNum(n) {
          return n < 10 ? "0" + n : String(n);
        }
        function render() {
          var max = maxIndex();
          if (index > max) index = max;
          if (index < 0) index = 0;
          track.style.transform = "translate3d(calc(" + index + " * -1 * (100% + var(--carousel-gap)) / var(--carousel-per-view)), 0, 0)";
          var endNum = Math.min(cItems.length, index + perView());
          var rangeText = perView() > 1
            ? formatNum(index + 1) + "-" + formatNum(endNum) + " / " + formatNum(cItems.length)
            : formatNum(index + 1) + " / " + formatNum(cItems.length);
          statusEl.textContent = rangeText + (userPaused ? " · Manual" : "");
          pauseBtn.textContent = userPaused ? "Play" : "Pause";
          pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
          pauseBtn.setAttribute("aria-label", userPaused ? "Resume auto-advance" : "Pause auto-advance");
        }
        function step(delta) {
          var max = maxIndex();
          if (max === 0) return;
          if (delta > 0) {
            index = index >= max ? 0 : index + 1;
          } else {
            index = index <= 0 ? max : index - 1;
          }
          render();
        }
        function syncTimer() {
          if (timer) {
            clearInterval(timer);
            timer = null;
          }
          if (!userPaused && !isHovered && !isFocused && isInView && !document.hidden) {
            timer = setInterval(function () {
              step(1);
            }, 5000);
          }
        }

        prevBtn.addEventListener("click", function () {
          step(-1);
          syncTimer();
        });
        nextBtn.addEventListener("click", function () {
          step(1);
          syncTimer();
        });
        pauseBtn.addEventListener("click", function () {
          userPaused = !userPaused;
          render();
          syncTimer();
        });

        cWrap.addEventListener("mouseenter", function () {
          isHovered = true;
          syncTimer();
        });
        cWrap.addEventListener("mouseleave", function () {
          isHovered = false;
          syncTimer();
        });
        cWrap.addEventListener("focusin", function () {
          isFocused = true;
          syncTimer();
        });
        cWrap.addEventListener("focusout", function (e) {
          if (!cWrap.contains(e.relatedTarget)) {
            isFocused = false;
            syncTimer();
          }
        });

        var touchStartX = 0;
        var touchStartY = 0;
        viewport.addEventListener("touchstart", function (e) {
          if (!e.touches || !e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }, { passive: true });
        viewport.addEventListener("touchend", function (e) {
          if (!e.changedTouches || !e.changedTouches.length) return;
          var dx = e.changedTouches[0].clientX - touchStartX;
          var dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            step(dx < 0 ? 1 : -1);
            syncTimer();
          }
        }, { passive: true });

        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (ent) {
              isInView = ent.isIntersecting;
              syncTimer();
            });
          }, { threshold: 0.25 });
          io.observe(cWrap);
        } else {
          isInView = true;
        }

        document.addEventListener("visibilitychange", syncTimer);
        if (desktopMQ.addEventListener) {
          desktopMQ.addEventListener("change", function () {
            render();
            syncTimer();
          });
        }

        render();
        syncTimer();
      })();
    }

    if (s.img) {
      var fig = document.createElement("figure");
      fig.style.cssText = "margin: 24px 0 0;";
      var img = document.createElement("img");
      img.src = s.img;
      img.alt = s.figAlt || s.caption || "Case study figure";
      img.style.cssText = "width: 100%; border-radius: 16px; display: block; border: 1px solid rgba(0,0,0,0.08);";
      fig.appendChild(img);
      if (s.caption) {
        var cap = document.createElement("figcaption");
        cap.textContent = s.caption;
        cap.style.cssText = "margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-4);";
        fig.appendChild(cap);
      }
      body.appendChild(fig);
    }

    if (s.photo) {
      var pair = document.createElement("div");
      pair.className = "pair";
      var description = document.createElement("div");
      while (body.firstChild) description.appendChild(body.firstChild);
      pair.append(description, makeFigure(s.photo, false));
      body.appendChild(pair);
    }
    if (s.closing) s.closing.forEach(appendCopy);
    if (s.story) body.innerHTML = s.story;
    sec.appendChild(body);
    secWrap.appendChild(sec);

    if (railWrap) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "case-rail-item" + (i === 0 ? " case-rail-item--active" : "");
      if (i === 0) btn.setAttribute("aria-current", "location");
      var lbl = document.createElement("span");
      lbl.className = "case-rail-lbl";
      lbl.textContent = s.railLabel || s.title.replace(/^\d+\s*[·.]\s*/, "");
      var tick = document.createElement("span");
      tick.className = "case-rail-tick";
      btn.appendChild(lbl);
      btn.appendChild(tick);
      btn.addEventListener("click", function () {
        var target = document.getElementById("sec-" + i);
        if (!target) return;
        var y = target.getBoundingClientRect().top + window.scrollY - 88;
        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: y, behavior: reduced ? "instant" : "smooth" });
      });
      railWrap.appendChild(btn);
      railLinks.push({ id: "sec-" + i, el: btn });
    }
  });

  var progressEl = document.getElementById("case-progress");
  var footerEl = document.querySelector(".sig-footer");
  function updateScrollUI() {
    if (progressEl) {
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressEl.style.transform = "scaleX(" + ratio + ")";
    }
    if (railWrap && footerEl) {
      var fRect = footerEl.getBoundingClientRect();
      var rRect = railWrap.getBoundingClientRect();
      var railMid = rRect.top + rRect.height * 0.5;
      railWrap.classList.toggle("case-rail--on-dark", fRect.top <= railMid);
    }
    if (railLinks.length) {
      var threshold = window.innerHeight * 0.35;
      var activeIdx = 0;
      railLinks.forEach(function (item, idx) {
        var el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          activeIdx = idx;
        }
      });
      railLinks.forEach(function (item, idx) {
        var isActive = idx === activeIdx;
        item.el.classList.toggle("case-rail-item--active", isActive);
        if (isActive) item.el.setAttribute("aria-current", "location");
        else item.el.removeAttribute("aria-current");
      });
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  var nextWrap = document.getElementById("case-next");
  if (nextWrap && data.nextCase && CASES_DATA[data.nextCase]) {
    var nextData = CASES_DATA[data.nextCase];
    var nextUrl = "/case/" + encodeURIComponent(data.nextCase);
    nextWrap.hidden = false;
    nextWrap.innerHTML = '<div><span class="case-next-label">Next Case Study</span><a class="case-next-title" href="' + nextUrl + '">' + nextData.title + ' &rarr;</a></div><a class="sn-btn sn-btn--solid" href="' + nextUrl + '"><span>Read next &rarr;</span></a>';
    if (window.initSnButtons) window.initSnButtons();
  } else if (nextWrap && data.backToWork) {
    nextWrap.innerHTML = '<a class="sn-btn sn-btn--solid" href="work.html"><span>Back to all work &rarr;</span></a>';
    nextWrap.hidden = false;
    if (window.initSnButtons) window.initSnButtons();
  }
});
