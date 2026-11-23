/* Publications page: research atlas (topic map | research story or selected
   paper, with the collaborating institutions' logos underneath), the topic
   filter chips under it, and filtering of the paper list.

   Everything is read from publications.md, so that stays the only file to edit.

   Chips (#pub-topics), one <button data-topic="key"> each:
     - "all" and "first" (first or co-first author) are built-in filters;
     - every other chip is a research area with data-color (cloud colour),
       data-short (label on the map) and data-desc (shown when the area is
       chosen). data-anchor="center" puts that area in the middle; the rest go
       round a ring in chip order. data-label="inside" puts the area's name
       inside its cloud (otherwise it sits just outside; data-label-gap moves
       it nearer or further, in map units). data-thesis="PhD
       Thesis" adds a badge to that area's description in the panel.

   The right-hand panel starts with whatever publications.md puts in
   .pm-detail-body (the research story); any [data-topic] inside it becomes a
   coloured tag that filters the map. Choosing an area shows its description;
   clicking a dot shows that paper; clicking the dot again, a filter, or Reset
   goes back.

   Institutions (#pub-orgs): one <li data-org="key" data-name="Full name">
   each (optional data-note: a line under the name), holding a button with a
   logo and a short label. The strip shows the institutions behind whatever is
   on screen: every paper in the current filter, or only the selected paper.
   Clicking a logo filters to that collaboration's papers and shows them as a
   trajectory, newest first; clicking it again goes back.

   Papers: each .paper-entry has
     data-topics="key key"   research areas
     data-orgs="key key"     institutions of its authors
     data-summary="..."      one sentence for the details panel
     data-status="review"    for submissions under double-blind review: shown
                             with a descriptive name only, no venue or summary
     data-role="..."         optional; otherwise worked out from the authors
                             line (bold name = me, a dagger after it = co-first)

   Each paper is pulled to the average of its areas' anchors, so a paper in
   two areas lands where those two clouds overlap.

   Other pages can show the same atlas without the list: a
   <div id="pub-atlas-embed" data-src="publications.html"> is filled from the
   publications page itself (fetched), so publications.md stays the only place
   the papers, areas and story are written down. There, the paper link opens
   the publications page at that paper (publications.html#pub-...).

   Written without d3 on purpose: require.js is loaded on every page (for
   thebe), and d3's UMD build registers itself with require.js instead of
   defining window.d3, so a d3 version would silently draw nothing. */

// cfg: { atlas: the #pub-atlas element, chips: the #pub-topics element,
//        entries: the .paper-entry elements, listUrl: set when embedded }
function initPubAtlas(cfg) {
  "use strict";

  var chipBox = cfg.chips;
  var atlas = cfg.atlas;
  var embedded = !!cfg.listUrl;
  var mapBox = atlas.querySelector(".pub-map");
  var detailBox = atlas.querySelector(".pm-detail");
  var orgList = atlas.querySelector(".pm-orgs");
  var resetBtn = atlas.querySelector(".pm-reset");
  var detailHead = detailBox && detailBox.querySelector(".pm-detail-head");
  var detailBody = detailBox && detailBox.querySelector(".pm-detail-body");
  var storyHead = detailHead ? detailHead.textContent.trim() : "";
  var storyHTML = detailBody ? detailBody.innerHTML : "";
  // The header keeps its label in a span, so a link can sit beside it: on
  // other pages, "All publications" goes in the panel's top-right corner.
  var headLabel = null;
  if (detailHead) {
    detailHead.textContent = "";
    headLabel = detailHead.appendChild(document.createElement("span"));
    headLabel.textContent = storyHead;
    if (cfg.listUrl) {
      var more = document.createElement("a");
      more.className = "pm-more";
      more.href = cfg.listUrl;
      more.textContent = "All publications \u2192";
      detailHead.appendChild(more);
    }
  }

  var SVG_NS = "http://www.w3.org/2000/svg";
  var W = 560, H = 480, CX = W / 2, CY = H / 2, R = 150;
  var LABEL_FS = 12.5;     // area label size in map units at desktop width (set in buildMap)
  var DOT_GAP = 23;        // closest two dots may sit
  var REGION_PAD = 42;     // how far a cloud reaches past its outermost dot
  var DOT_R = 6.5, DOT_R_FIRST = 8.5;
  var BUILTIN = { all: true, first: true };

  function text(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }
  function words(s) { return (s || "").split(/\s+/).filter(Boolean); }
  function make(tag, cls, content) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (content != null) el.textContent = content;
    return el;
  }
  function svgEl(name, attrs, parent) {
    var node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(node);
    return node;
  }
  function mean(list, f) { return list.reduce(function (s, x) { return s + f(x); }, 0) / list.length; }

  /* ---------- read the page ---------- */

  var buttons = Array.prototype.slice.call(chipBox.querySelectorAll("button[data-topic]"));
  var topics = buttons.filter(function (b) { return !BUILTIN[b.dataset.topic]; }).map(function (b) {
    return { key: b.dataset.topic, color: b.dataset.color || "#888",
             label: text(b), short: b.dataset.short || text(b),
             desc: b.dataset.desc || "", thesis: b.dataset.thesis || "",
             center: b.dataset.anchor === "center", inside: b.dataset.label === "inside",
             gap: parseFloat(b.dataset.labelGap) };
  });
  var topicByKey = {};
  topics.forEach(function (t) { topicByKey[t.key] = t; });

  var orgs = {};
  if (orgList) {
    Array.prototype.forEach.call(orgList.querySelectorAll("li[data-org]"), function (li) {
      var img = li.querySelector("img");
      orgs[li.dataset.org] = { key: li.dataset.org, li: li, name: li.dataset.name || text(li),
                               note: li.dataset.note || "", logo: img ? img.src : "",
                               button: li.querySelector("button") || li };
      li.title = li.dataset.name || text(li);
    });
  }

  // Only "First author", "Co-first author" or "Co-author" is shown.
  function roleOf(entry) {
    if (entry.dataset.role) return entry.dataset.role;
    var authors = entry.querySelector(".paper-authors");
    var me = authors && authors.querySelector("b");
    if (!me) return "";
    var mark = me.nextElementSibling;
    if (mark && mark.classList.contains("corresponding") && mark.textContent.indexOf("†") >= 0) {
      return "Co-first author";
    }
    var before = document.createRange();
    before.setStart(authors, 0);
    before.setEndBefore(me);
    return /,/.test(before.toString()) ? "Co-author" : "First author";
  }

  var papers = Array.prototype.map.call(cfg.entries, function (entry) {
    var title = text(entry.querySelector(".paper-title"));
    if (!entry.id) {
      entry.id = "pub-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
    }
    var role = roleOf(entry);
    var review = entry.dataset.status === "review";
    return {
      entry: entry, title: title, role: role, review: review,
      first: /^(first|co-first)/i.test(role),
      badge: review ? "Under review" : (text(entry.querySelector(".paper-venue b")) || text(entry.querySelector(".paper-venue"))),
      year: (text(entry.querySelector(".paper-venue")).match(/20\d\d/) || [""])[0],
      summary: review ? "" : (entry.dataset.summary || ""),
      topics: words(entry.dataset.topics).filter(function (k) { return topicByKey[k]; }),
      orgs: words(entry.dataset.orgs).filter(function (k) { return orgs[k]; }),
      links: Array.prototype.filter.call(entry.querySelectorAll(".paper-links a"), function (a) {
        return a.getAttribute("href");
      })
    };
  });

  // Each card gets a row of its institutions' logos, above its buttons.
  papers.forEach(function (p) {
    if (embedded || !p.orgs.length) return;
    var row = make("div", "paper-orgs");
    p.orgs.forEach(function (k) {
      var chip = make("span", "paper-org");
      var img = make("img");
      img.src = orgs[k].logo;
      img.alt = "";
      chip.appendChild(img);
      chip.appendChild(document.createTextNode(orgs[k].name));
      row.appendChild(chip);
    });
    var links = p.entry.querySelector(".paper-links");
    var content = p.entry.querySelector(".paper-content");
    if (links) links.parentNode.insertBefore(row, links);
    else if (content) content.appendChild(row);
  });

  // Filters: "all", "first", an area key, or "org:<key>" for a collaboration.
  function orgOf(key) { return key.indexOf("org:") === 0 ? orgs[key.slice(4)] : null; }
  function matches(p, key) {
    if (key === "all") return true;
    if (key === "first") return p.first;
    var org = orgOf(key);
    if (org) return p.orgs.indexOf(org.key) >= 0;
    return p.topics.indexOf(key) >= 0;
  }

  /* ---------- chips ---------- */

  buttons.forEach(function (b) {
    var key = b.dataset.topic;
    if (b.dataset.color) {
      var swatch = make("span", "pm-swatch");
      swatch.style.background = b.dataset.color;
      b.insertBefore(swatch, b.firstChild);
    }
    b.appendChild(make("span", "pm-count", papers.filter(function (p) { return matches(p, key); }).length));
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () { setTopic(key); });
  });

  /* ---------- geometry ---------- */

  // Convex hull (Andrew's monotone chain) of [x, y] points.
  function hull(points) {
    var p = points.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cross(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    function half(list) {
      var out = [];
      list.forEach(function (pt) {
        while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], pt) <= 0) out.pop();
        out.push(pt);
      });
      out.pop();
      return out;
    }
    return half(p).concat(half(p.slice().reverse()));
  }

  // A rounded cloud around some dots: the hull of a circle around each dot.
  // Works the same for one dot (a circle), two (a capsule) or many.
  function cloud(points, pad) {
    var ring = [];
    points.forEach(function (pt) {
      for (var k = 0; k < 18; k++) {
        var a = (k / 18) * 2 * Math.PI;
        ring.push([pt[0] + pad * Math.cos(a), pt[1] + pad * Math.sin(a)]);
      }
    });
    return hull(ring);
  }

  // Closed Catmull-Rom curve through the points, written as cubic Beziers.
  function smoothPath(pts) {
    var n = pts.length, f = function (v) { return v.toFixed(1); };
    var d = "M" + f(pts[0][0]) + "," + f(pts[0][1]);
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += "C" + [
        p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6,
        p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6,
        p2[0], p2[1]
      ].map(f).join(",");
    }
    return d + "Z";
  }

  // Anchor per area: the centre one in the middle, the rest round a ring with
  // the gap between the first and last at the top.
  function anchorsFor() {
    var ring = topics.filter(function (t) { return !t.center; });
    var anchors = {};
    ring.forEach(function (t, i) {
      var a = (-90 + 180 / ring.length + (360 * i) / ring.length) * Math.PI / 180;
      anchors[t.key] = { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
    });
    topics.forEach(function (t) { if (t.center) anchors[t.key] = { x: CX, y: CY }; });
    return anchors;
  }

  // Each paper starts at the average of its areas' anchors; then dots are
  // pushed apart until none overlap. Deterministic, so the map is the same on
  // every visit.
  function layout(anchors) {
    papers.forEach(function (p, i) {
      p.tx = CX; p.ty = CY;
      if (p.topics.length) {
        p.tx = mean(p.topics, function (k) { return anchors[k].x; });
        p.ty = mean(p.topics, function (k) { return anchors[k].y; });
      }
      p.x = p.tx + Math.cos(i * 2.4) * 8;
      p.y = p.ty + Math.sin(i * 2.4) * 8;
    });
    for (var step = 0; step < 320; step++) {
      papers.forEach(function (p) { p.x += (p.tx - p.x) * 0.08; p.y += (p.ty - p.y) * 0.08; });
      for (var i = 0; i < papers.length; i++) {
        for (var j = i + 1; j < papers.length; j++) {
          var a = papers[i], b = papers[j];
          var dx = b.x - a.x, dy = b.y - a.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist >= DOT_GAP) continue;
          if (dist < 0.01) { dx = Math.cos(j); dy = Math.sin(j); dist = 1; }
          var push = (DOT_GAP - dist) / 2 / dist;
          a.x -= dx * push; a.y -= dy * push;
          b.x += dx * push; b.y += dy * push;
        }
      }
    }
    papers.forEach(function (p) {
      p.x = Math.max(REGION_PAD, Math.min(W - REGION_PAD, p.x));
      p.y = Math.max(REGION_PAD, Math.min(H - REGION_PAD, p.y));
    });
  }

  function boxAt(x, y, w, h) { return { x0: x - w / 2, x1: x + w / 2, y0: y - h / 2, y1: y + h / 2 }; }

  // How far a box is from the nearest dot.
  function clearance(box) {
    return Math.min.apply(null, papers.map(function (p) {
      return Math.hypot(Math.max(box.x0 - p.x, 0, p.x - box.x1), Math.max(box.y0 - p.y, 0, p.y - box.y1));
    }));
  }

  // How much a box overlaps boxes already placed (with a little margin).
  function overlap(box, placed) {
    return placed.reduce(function (s, b) {
      var ox = Math.min(b.x1, box.x1) - Math.max(b.x0, box.x0);
      var oy = Math.min(b.y1, box.y1) - Math.max(b.y0, box.y0);
      return s + (ox > -6 && oy > -6 ? (ox + 6) * (oy + 6) : 0);
    }, 0);
  }

  // Is a point inside a polygon (ray casting)?
  function inside(pt, ring) {
    var hit = false;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      var a = ring[i], b = ring[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) &&
          pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit;
    }
    return hit;
  }

  // Area labels. data-label="inside" ones go inside their own cloud, in the
  // clearest gap between its dots, preferring the part no other cloud covers.
  // The rest sit a fixed small gap outside their own cloud's visible edge, on
  // whichever of 48 sides is least covered by other clouds and labels,
  // preferring to point away from the middle of the map.
  function placeLabels() {
    var GAP = 5;                                // label to own cloud edge, unless data-label-gap
    var cloudsOf = {};
    topics.forEach(function (t) {
      var pts = papers.filter(function (p) { return p.topics.indexOf(t.key) >= 0; });
      if (pts.length) cloudsOf[t.key] = pts.map(function (p) { return [p.x, p.y]; });
    });
    function ringOf(key, pad) { return cloud(cloudsOf[key], pad); }
    var cx0 = mean(papers, function (p) { return p.x; }), cy0 = mean(papers, function (p) { return p.y; });
    var placed = [], spots = {};

    function probesOf(box, x, y) {
      return [[box.x0, box.y0], [box.x1, box.y0], [box.x0, box.y1], [box.x1, box.y1],
              [x, y], [x, box.y0], [x, box.y1], [box.x0, y], [box.x1, y]];
    }
    // How many of a box's probe points other areas' clouds cover.
    function coveredBy(otherRings, probes) {
      return otherRings.reduce(function (n, r) {
        return n + probes.filter(function (q) { return inside(q, r); }).length;
      }, 0);
    }
    function crowding(box) {
      return placed.reduce(function (sum, o) {
        var gx = Math.max(o.x0 - box.x1, box.x0 - o.x1, 0), gy = Math.max(o.y0 - box.y1, box.y0 - o.y1, 0);
        return sum + Math.max(0, 28 - Math.hypot(gx, gy));
      }, 0);
    }

    var order = topics.filter(function (t) { return t.inside && cloudsOf[t.key]; })
                      .concat(topics.filter(function (t) { return !t.inside && cloudsOf[t.key]; }));
    order.forEach(function (t) {
      var pts = cloudsOf[t.key];
      var mx = mean(pts, function (q) { return q[0]; }), my = mean(pts, function (q) { return q[1]; });
      var w = t.short.length * LABEL_FS * 0.72 + 4, h = LABEL_FS + 2;
      var best = null;

      if (t.inside) {
        var own = ringOf(t.key, REGION_PAD - 4);
        var cores = Object.keys(cloudsOf).filter(function (k) { return k !== t.key; })
                          .map(function (k) { return ringOf(k, REGION_PAD - 12); });
        var xs = own.map(function (q) { return q[0]; }), ys = own.map(function (q) { return q[1]; });
        for (var gx = Math.min.apply(null, xs); gx <= Math.max.apply(null, xs); gx += 5) {
          for (var gy = Math.min.apply(null, ys); gy <= Math.max.apply(null, ys); gy += 5) {
            var gb = boxAt(gx, gy, w, h), probes = probesOf(gb, gx, gy);
            if (!probes.every(function (q) { return inside(q, own); })) continue;
            var room = clearance(gb);
            if (room < 10) continue;
            var gscore = Math.min(22, room) - 6 * coveredBy(cores, probes) -
                         4 * overlap(gb, placed) - 0.05 * Math.hypot(gx - mx, gy - my);
            if (!best || gscore > best.score) best = { score: gscore, x: gx, y: gy, box: gb };
          }
        }
      }

      if (!best) {
        var edgeRing = ringOf(t.key, REGION_PAD + 10);  // cloud plus its soft edge
        var others = Object.keys(cloudsOf).filter(function (k) { return k !== t.key; })
                           .map(function (k) { return ringOf(k, REGION_PAD + 4); });
        var off = Math.hypot(mx - cx0, my - cy0);
        var away = off > 20 ? { x: (mx - cx0) / off, y: (my - cy0) / off } : null;
        var gap = isNaN(t.gap) ? GAP : t.gap;
        for (var k = 0; k < 48; k++) {
          var a = (k / 48) * 2 * Math.PI, ux = Math.cos(a), uy = Math.sin(a);
          var edge = edgeRing.reduce(function (b, q) {
            return (q[0] - mx) * ux + (q[1] - my) * uy > (b[0] - mx) * ux + (b[1] - my) * uy ? q : b;
          });
          var lx = edge[0] + ux * (gap + Math.abs(ux) * w / 2), ly = edge[1] + uy * (gap + Math.abs(uy) * h / 2);
          var box = boxAt(lx, ly, w, h);
          var score = -12 * coveredBy(others, probesOf(box, lx, ly)) - 4 * overlap(box, placed) -
                      3 * crowding(box) + Math.min(20, clearance(box)) +
                      (away ? 18 * (ux * away.x + uy * away.y) : 0);
          if (!best || score > best.score) best = { score: score, x: lx, y: ly, box: box };
        }
      }
      placed.push(best.box);
      spots[t.key] = best;
    });
    return spots;
  }

  /* ---------- map ---------- */

  var regions = [];
  var tip = null;

  function buildMap() {
    if (!mapBox || !topics.length || !papers.length) return;
    // The map is drawn ~530px wide on a desktop. On a narrower screen it is
    // scaled down, so labels get proportionally larger map units to stay
    // about 12px on screen.
    var mapWidth = mapBox.clientWidth || 530;
    LABEL_FS = Math.max(12.5, Math.min(21, 12.5 * 530 / mapWidth));
    var anchors = anchorsFor();
    layout(anchors);

    var svg = svgEl("svg", {
      preserveAspectRatio: "xMidYMid meet",
      role: "img", "aria-label": "Map of research areas; each dot is a paper"
    });
    var filter = svgEl("filter", { id: "pm-blur", x: "-30%", y: "-30%", width: "160%", height: "160%" },
                       svgEl("defs", {}, svg));
    svgEl("feGaussianBlur", { stdDeviation: 11 }, filter);
    var gRegions = svgEl("g", { "class": "pm-regions" }, svg);
    var gDots = svgEl("g", { "class": "pm-dots" }, svg);
    var gLabels = svgEl("g", { "class": "pm-labels" }, svg);

    var spots = placeLabels();
    topics.forEach(function (t) {
      var pts = papers.filter(function (p) { return p.topics.indexOf(t.key) >= 0; })
                      .map(function (p) { return [p.x, p.y]; });
      if (!pts.length) return;
      var path = svgEl("path", {
        "class": "pm-region", d: smoothPath(cloud(pts, REGION_PAD)),
        fill: t.color, filter: "url(#pm-blur)"
      }, gRegions);
      path.addEventListener("click", function () { toggleTopic(t.key); });
      regions.push({ key: t.key, path: path });

      var spot = spots[t.key];
      var label = svgEl("text", {
        "class": "pm-label", x: spot.x.toFixed(1), y: (spot.y + LABEL_FS * 0.35).toFixed(1),
        "text-anchor": "middle"
      }, gLabels);
      label.style.setProperty("--c", t.color);
      label.style.fontSize = LABEL_FS + "px";
      label.textContent = t.short;
      label.addEventListener("click", function () { toggleTopic(t.key); });
    });

    papers.forEach(function (p) {
      var cls = "pm-dot " + (p.review ? "is-review" : p.first ? "is-first" : "is-co");
      p.dot = svgEl("circle", {
        "class": cls, cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: p.first ? DOT_R_FIRST : DOT_R
      }, gDots);
      p.dot.addEventListener("mouseenter", function () { showTip(p); });
      p.dot.addEventListener("mouseleave", hideTip);
      p.dot.addEventListener("click", function () { hideTip(); selectPaper(p); });
    });

    // Crop the view to the clouds and labels, so the map has no
    // empty margins whatever the papers' layout turns out to be.
    var fit = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    function grow(b, pad) {
      fit.x0 = Math.min(fit.x0, b.x0 - pad); fit.y0 = Math.min(fit.y0, b.y0 - pad);
      fit.x1 = Math.max(fit.x1, b.x1 + pad); fit.y1 = Math.max(fit.y1, b.y1 + pad);
    }
    var reach = REGION_PAD + 12;  // cloud edge plus most of the blur
    papers.forEach(function (p) { grow(boxAt(p.x, p.y, 0, 0), reach); });
    Object.keys(spots).forEach(function (k) { grow(spots[k].box, 6); });
    svg.setAttribute("viewBox", [fit.x0, fit.y0, fit.x1 - fit.x0, fit.y1 - fit.y0]
      .map(function (v) { return v.toFixed(1); }).join(" "));
    mapBox.appendChild(svg);
  }

  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;

  function showTip(p) {
    if (!canHover) return;
    if (!tip) {
      tip = make("div", "pm-tip");
      tip.setAttribute("role", "tooltip");
      document.body.appendChild(tip);
    }
    tip.textContent = "";
    tip.appendChild(make("div", "pm-tip-title", p.title));
    tip.appendChild(make("div", "pm-tip-venue", p.badge + " · " + p.role));
    tip.style.display = "block";
    var box = p.dot.getBoundingClientRect();
    var tw = tip.offsetWidth, th = tip.offsetHeight, pad = 10;
    var left = Math.max(pad, Math.min(window.innerWidth - tw - pad, box.left + box.width / 2 - tw / 2));
    var top = box.top - th - 10;
    if (top < pad) top = box.bottom + 10;
    tip.style.left = (left + window.scrollX) + "px";
    tip.style.top = (top + window.scrollY) + "px";
  }
  function hideTip() { if (tip) tip.style.display = "none"; }

  /* ---------- institutions ---------- */

  Object.keys(orgs).forEach(function (key) {
    var li = orgs[key].li;
    orgs[key].button.addEventListener("click", function () {
      setTopic(current === "org:" + key ? "all" : "org:" + key);
    });
    // Hovering a logo picks out that institution's papers on the map.
    li.addEventListener("mouseenter", function () {
      papers.forEach(function (p) { if (p.dot) p.dot.classList.toggle("is-org-off", p.orgs.indexOf(key) < 0); });
    });
    li.addEventListener("mouseleave", function () {
      papers.forEach(function (p) { if (p.dot) p.dot.classList.remove("is-org-off"); });
    });
  });

  // While a collaboration is chosen every logo stays, so you can switch to
  // another; otherwise only the institutions behind what is on screen.
  function showOrgs() {
    var shown = {}, active = orgOf(current);
    if (active && !selected) {
      Object.keys(orgs).forEach(function (k) { shown[k] = true; });
    } else {
      (selected ? [selected] : papers.filter(function (p) { return matches(p, current); }))
        .forEach(function (p) { p.orgs.forEach(function (k) { shown[k] = true; }); });
    }
    Object.keys(orgs).forEach(function (k) {
      orgs[k].li.classList.toggle("is-hidden", !shown[k]);
      orgs[k].li.classList.toggle("is-active", !!active && active.key === k);
      orgs[k].button.setAttribute("aria-pressed", String(!!active && active.key === k));
    });
    if (orgList) orgList.classList.toggle("has-active", !!active && !selected);
    // Reset only stands out when there is something to reset.
    if (resetBtn) resetBtn.classList.toggle("is-idle", current === "all" && !selected);
  }

  /* ---------- right-hand panel ---------- */

  var selected = null;

  // Fade the bottom of the panel while there is more to scroll to.
  function scrollHint() {
    if (!detailBody) return;
    detailBody.classList.toggle("has-more",
      detailBody.scrollHeight - detailBody.clientHeight - detailBody.scrollTop > 4);
  }
  if (detailBody) detailBody.addEventListener("scroll", scrollHint);

  function areaTag(t, tagName) {
    var tag = make(tagName || "span", "pm-tag", t.label);
    tag.style.setProperty("--tag", t.color);
    return tag;
  }

  // Turn every [data-topic] in the story into a coloured tag that filters the
  // map, and colour each step's marker after its first area.
  function wireStory(root) {
    Array.prototype.forEach.call(root.querySelectorAll("[data-topic]"), function (el) {
      var t = topicByKey[el.dataset.topic];
      if (!t) return;
      el.classList.add("pm-tag");
      el.style.setProperty("--tag", t.color);
      el.addEventListener("click", function () { setTopic(t.key); });
    });
    Array.prototype.forEach.call(root.querySelectorAll(".pm-story li"), function (li) {
      var first = li.querySelector("[data-topic]");
      var t = first && topicByKey[first.dataset.topic];
      if (t) li.style.setProperty("--c", t.color);
    });
  }

  // A collaboration's papers as a trajectory, newest first, each step
  // coloured like its dot on the map; clicking a step opens that paper.
  function showCollaboration(org) {
    headLabel.textContent = "Collaboration";
    detailBody.textContent = "";
    var head = make("div", "pm-org-head");
    var img = make("img");
    img.src = org.logo;
    img.alt = "";
    head.appendChild(img);
    var names = make("div");
    names.appendChild(make("div", "pm-org-name", org.name));
    if (org.note) names.appendChild(make("div", "pm-org-note", org.note));
    head.appendChild(names);
    detailBody.appendChild(head);

    var list = make("ol", "pm-story pm-traj");
    papers.filter(function (p) { return matches(p, current); }).forEach(function (p) {
      var li = make("li");
      li.style.setProperty("--c", p.review ? "var(--pm-review)" : p.first ? "var(--pm-first)" : "var(--pm-co)");
      var step = make("button", "pm-traj-step");
      step.type = "button";
      var when = p.review ? "Under review" : (p.badge.indexOf(p.year) >= 0 ? p.badge : p.badge + " " + p.year);
      step.appendChild(make("span", "pm-story-when", when + " \u00b7 " + p.role));
      step.appendChild(make("span", "pm-traj-title", p.title));
      step.addEventListener("click", function () { selectPaper(p); });
      li.appendChild(step);
      list.appendChild(li);
    });
    detailBody.appendChild(list);
  }

  // No dot selected: the research story, a collaboration's trajectory, or the
  // chosen area's description.
  function showOverview() {
    if (selected && selected.dot) selected.dot.classList.remove("is-active");
    selected = null;
    showOrgs();
    if (!detailBody) return;
    detailBody.scrollTop = 0;
    var org = orgOf(current);
    if (org) { showCollaboration(org); scrollHint(); return; }
    var t = topicByKey[current];
    if (!t) {
      headLabel.textContent = storyHead;
      detailBody.innerHTML = storyHTML;
      wireStory(detailBody);
      scrollHint();
      return;
    }
    headLabel.textContent = "Research area";
    detailBody.textContent = "";
    var top = make("div", "pm-meta");
    top.appendChild(areaTag(t));
    if (t.thesis) top.appendChild(make("span", "pm-thesis-badge", t.thesis));
    detailBody.appendChild(top);
    detailBody.appendChild(make("h4", "pm-detail-title", t.label));
    if (t.desc) detailBody.appendChild(make("p", "pm-summary", t.desc));
    var n = papers.filter(function (p) { return matches(p, current); }).length;
    detailBody.appendChild(make("p", "pm-note",
      (n === 1 ? "One paper" : n + " papers") + " in this area are highlighted. Click a dot to open one."));
    scrollHint();
  }

  function selectPaper(p) {
    if (selected === p) { showOverview(); return; }  // second click deselects
    if (selected && selected.dot) selected.dot.classList.remove("is-active");
    selected = p;
    if (p.dot) p.dot.classList.add("is-active");
    showOrgs();
    if (!detailBody) return;

    headLabel.textContent = "Selected paper";
    detailBody.textContent = "";
    var meta = make("div", "pm-meta");
    meta.appendChild(make("span", "pm-badge" + (p.review ? " is-review" : ""), p.badge));
    if (p.role) meta.appendChild(make("span", "pm-role", p.role));
    detailBody.appendChild(meta);
    detailBody.appendChild(make("h4", "pm-detail-title", p.title));
    if (p.summary) detailBody.appendChild(make("p", "pm-summary", p.summary));

    var tags = make("div", "pm-tags");
    p.topics.forEach(function (k) { tags.appendChild(areaTag(topicByKey[k])); });
    detailBody.appendChild(tags);

    if (p.review) {
      detailBody.appendChild(make("p", "pm-note", "Under double-blind review. Details will be added once it is public."));
    }
    var actions = make("div", "pm-actions");
    p.links.forEach(function (a, i) {
      var link = make("a", i === 0 ? "pm-btn pm-btn-primary" : "pm-btn", i === 0 ? "Open paper ↗" : text(a));
      link.href = a.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);
    });
    var jump;
    if (embedded) {
      jump = make("a", "pm-btn pm-btn-quiet", "In all publications →");
      jump.href = cfg.listUrl + "#" + p.entry.id;
    } else {
      jump = make("button", "pm-btn pm-btn-quiet", "Show in list ↓");
      jump.type = "button";
      jump.addEventListener("click", function () { jumpTo(p); });
    }
    actions.appendChild(jump);
    detailBody.appendChild(actions);
    detailBody.scrollTop = 0;
    scrollHint();
  }

  /* ---------- filtering ---------- */

  var current = "all";

  function setTopic(key, keepSelection) {
    current = key;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.topic === key)); });
    var focused = !!topicByKey[key];
    regions.forEach(function (r) {
      r.path.classList.toggle("is-active", focused && r.key === key);
      r.path.classList.toggle("is-dim", focused && r.key !== key);
    });
    papers.forEach(function (p) {
      var on = matches(p, key);
      p.entry.classList.toggle("pm-hidden", !on);
      if (p.dot) p.dot.classList.toggle("is-dim", !on);
    });
    if (keepSelection && selected) showOrgs(); else showOverview();
  }

  // Clicking the cloud that is already active goes back to every paper.
  function toggleTopic(key) { setTopic(current === key ? "all" : key); }

  function jumpTo(p) {
    if (!matches(p, current)) setTopic("all", true);
    p.entry.scrollIntoView({ behavior: "smooth", block: "center" });
    p.entry.classList.remove("pm-flash");
    void p.entry.offsetWidth;  // restart the animation if it is still running
    p.entry.classList.add("pm-flash");
  }

  atlas.classList.add("pm-ready");
  buildMap();
  if (resetBtn) resetBtn.addEventListener("click", function () { setTopic("all"); });
  chipBox.classList.add("pm-ready");
  setTopic(chipBox.dataset.default || "all");

  // Arriving from another page's atlas (publications.html#pub-...): open that
  // paper on the map and bring it into view in the list.
  if (!embedded && location.hash) {
    var arrived = papers.filter(function (p) { return "#" + p.entry.id === location.hash; })[0];
    if (arrived) {
      selectPaper(arrived);
      setTimeout(function () { jumpTo(arrived); }, 150);
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var embed = document.getElementById("pub-atlas-embed");
  if (embed) {
    var src = embed.dataset.src || "publications.html";
    fetch(src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var atlas = doc.getElementById("pub-atlas"), chips = doc.getElementById("pub-topics");
      if (!atlas || !chips) return;  // leave the fallback link in place
      embed.textContent = "";
      atlas = embed.appendChild(document.importNode(atlas, true));
      initPubAtlas({
        atlas: atlas,
        chips: document.importNode(chips, true),
        entries: Array.prototype.map.call(doc.querySelectorAll(".paper-entry"), function (e) {
          return document.importNode(e, true);
        }),
        listUrl: src
      });
    }).catch(function () { /* offline or file://: the fallback link stays */ });
    return;
  }
  var chips = document.getElementById("pub-topics"), atlas = document.getElementById("pub-atlas");
  if (chips && atlas) {
    initPubAtlas({ atlas: atlas, chips: chips, entries: document.querySelectorAll(".paper-entry") });
  }
});
