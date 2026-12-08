/*
 * Mind map of an openEHR web template, drawn with markmap (https://markmap.js.org).
 *
 * The page layout (layouts/layout-webtemplate-mindmap.html) embeds the web template
 * JSON that the IG Publisher wrote for the WebTemplate resource, HTML-escaped, in
 * <div id="webtemplate-json">. Nothing is fetched, so the page also works when the
 * IG is opened from disk.
 *
 * Note: the publisher normalises the web template when it loads it. Translated
 * names and descriptions are lost (localizedNames etc. become [null]), so the map
 * shows the default-language names and the comment annotations.
 *
 * Like scripts/FilesetToMarkmap.py of the openEHR medication management IG: one
 * colour for all branches, archetype ids without "openEHR-EHR-" on a line of their
 * own, and the top EXPAND_LEVEL levels open at first. FHIR mappings are left out.
 */
(function () {
  "use strict";

  var dataEl = document.getElementById("webtemplate-json");
  var svg = document.getElementById("webtemplate-mindmap");
  var status = document.getElementById("webtemplate-mindmap-status");
  if (!dataEl || !svg) return;

  function fail(message) {
    if (status) {
      status.textContent = message;
      status.hidden = false;
    }
  }

  if (!window.markmap || !window.markmap.Markmap) {
    fail("The mind map library did not load.");
    return;
  }

  var wt;
  try {
    wt = JSON.parse(dataEl.textContent);
  } catch (e) {
    fail("The web template could not be read: " + e.message);
    return;
  }
  if (!wt || !wt.tree) {
    fail("The web template has no tree.");
    return;
  }

  // What the checkboxes switch on and off.
  var show = { rm: false, types: true, values: true };

  // Branches and circles, all in openEHR blue.
  var COLOUR = "#258BB0";
  // Levels open at first and after "Collapse", counted like markmap's
  // initialExpandLevel (the root is level 1): nodes from this level on are folded.
  var EXPAND_LEVEL = 3;
  // The fold level in use (-1: everything open), kept when a checkbox redraws.
  var level = EXPAND_LEVEL;

  var ARCHETYPE_ID = /^openEHR-[A-Z]+-[A-Z_]+\.[A-Za-z0-9_]+\.v\d+/;

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function occurrences(node) {
    var max = String(node.max) === "-1" ? "*" : node.max;
    return node.min + ".." + max;
  }

  function isArchetypeRoot(node) {
    return ARCHETYPE_ID.test(node.nodeId || "");
  }

  // openEHR-EHR-CLUSTER.problem_qualifier.v2 -> CLUSTER.problem_qualifier.v2
  function shortArchetypeId(id) {
    return id.replace(/^openEHR-EHR-/, "").replace(/^openEHR-/, "");
  }

  // The local codes of a coded element, as the template constrains them.
  function codedList(node) {
    var inputs = node.inputs || [];
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].type === "CODED_TEXT" && inputs[i].list && inputs[i].list.length) {
        return inputs[i].list;
      }
    }
    return null;
  }

  // An external value set, e.g. "//fhir.hl7.org/ValueSet/$expand?url=http://hl7.org/fhir/ValueSet/body-site".
  function externalValueSet(node) {
    var inputs = node.inputs || [];
    for (var i = 0; i < inputs.length; i++) {
      var t = inputs[i].terminology;
      if (t && t.indexOf("url=") >= 0) return t.substring(t.indexOf("url=") + 4);
    }
    return null;
  }

  // The IG Publisher publishes each local value set of an archetype as
  // ValueSet-<archetype id, underscores as hyphens>.<at-code of the element>.
  // Value set links open in a new tab, so the map keeps its state.
  function valueSetPage(archetypeId, node) {
    return "ValueSet-" + archetypeId.replace(/_/g, "-") + "." + node.nodeId + ".html";
  }

  function binding(termBindings) {
    if (!termBindings) return "";
    var keys = Object.keys(termBindings);
    for (var i = 0; i < keys.length; i++) {
      var v = termBindings[keys[i]] && termBindings[keys[i]].value;
      var m = /\[([^:\]]+)::([^\]]+)\]/.exec(v || "");
      if (m) return m[1] + " " + m[2];
    }
    return "";
  }

  function tooltip(node) {
    var lines = [node.id];
    if (node.aqlPath) lines.push(node.aqlPath);
    var a = node.annotations || {};
    Object.keys(a).forEach(function (k) {
      if (k !== "fhir_mapping") lines.push(k + ": " + a[k]);
    });
    var b = binding(node.termBindings);
    if (b) lines.push("Binding: " + b);
    return lines.join("\n");
  }

  function label(node, archetypeId) {
    var html = '<span class="wtm-name' + (isArchetypeRoot(node) ? " wtm-archetype" : "") +
      '" title="' + esc(tooltip(node)) + '">' + esc(node.name || node.id) + "</span>";
    html += ' <span class="wtm-occ">' + esc(occurrences(node)) + "</span>";
    if (show.types && !isArchetypeRoot(node) && node.rmType) {
      html += ' <span class="wtm-type">' + esc(node.rmType) + "</span>";
    }
    if (codedList(node) && archetypeId && /^at\d+/.test(node.nodeId || "")) {
      html += ' <a class="wtm-vs" href="' + esc(valueSetPage(archetypeId, node)) + '" target="_blank" rel="noopener">value set</a>';
    }
    var ext = externalValueSet(node);
    if (ext) {
      html += ' <a class="wtm-vs" href="' + esc(ext) + '" target="_blank" rel="noopener">' +
        esc(ext.substring(ext.lastIndexOf("/") + 1)) + "</a>";
    }
    // The archetype id always goes on a line of its own, so the node stays narrow.
    if (show.types && isArchetypeRoot(node)) {
      var page = "StructureDefinition-" + node.nodeId.replace(/_/g, "-") + ".html";
      html += '<br/><a class="wtm-type" href="' + esc(page) + '" target="_top" title="' +
        esc(node.nodeId) + '">' + esc(shortArchetypeId(node.nodeId)) + "</a>";
    }
    return html;
  }

  function valueLabel(item) {
    var html = '<span class="wtm-code">' + esc(item.value) + "</span> " + esc(item.label || "");
    var b = binding(item.termBindings);
    if (b) html += ' <span class="wtm-binding">' + esc(b) + "</span>";
    return html;
  }

  function build(node, archetypeId) {
    if (!show.rm && node.inContext) return null;
    var aid = isArchetypeRoot(node) ? node.nodeId : archetypeId;
    var children = [];
    (node.children || []).forEach(function (child) {
      var c = build(child, aid);
      if (c) children.push(c);
    });
    // Without the RM attributes, a context that holds nothing else is left out.
    if (!show.rm && node.rmType === "EVENT_CONTEXT" && children.length === 0) return null;
    var list = codedList(node);
    if (list && show.values) {
      list.forEach(function (item) {
        children.push({ content: valueLabel(item), children: [] });
      });
    }
    var result = { content: label(node, aid), children: children };
    // A node that holds only its coded values: folded unless everything is open.
    if (list && show.values && !(node.children || []).length) result.payload = { values: true };
    return result;
  }

  // Folds the tree at the current level (root = 1, as in markmap).
  function setFold(data, depth) {
    if (data.children && data.children.length) {
      var values = data.payload && data.payload.values;
      var fold = level >= 0 && (depth >= level || values);
      data.payload = Object.assign({}, data.payload, { fold: fold ? 1 : 0 });
      data.children.forEach(function (c) { setFold(c, depth + 1); });
    }
    return data;
  }

  function tree() {
    return setFold(build(wt.tree, null), 1);
  }

  var mm = window.markmap.Markmap.create(svg, window.markmap.deriveOptions({
    color: [COLOUR],
    maxWidth: 420,
    duration: 300
  }), tree());
  setTimeout(function () { mm.fit(); });

  function redraw() {
    mm.setData(tree()).then(function () { mm.fit(); });
  }

  document.querySelectorAll("[data-wtm-option]").forEach(function (box) {
    box.checked = show[box.getAttribute("data-wtm-option")];
    box.addEventListener("change", function () {
      show[box.getAttribute("data-wtm-option")] = box.checked;
      redraw();
    });
  });
  document.querySelectorAll("[data-wtm-expand]").forEach(function (button) {
    button.addEventListener("click", function () {
      level = parseInt(button.getAttribute("data-wtm-expand"), 10);
      redraw();
    });
  });
  var fit = document.getElementById("webtemplate-mindmap-fit");
  if (fit) fit.addEventListener("click", function () { mm.fit(); });

  var full = document.getElementById("webtemplate-mindmap-fullscreen");
  var box = document.getElementById("webtemplate-mindmap-box");
  if (full && box && document.fullscreenEnabled) {
    full.hidden = false;
    full.addEventListener("click", function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else box.requestFullscreen();
    });
    document.addEventListener("fullscreenchange", function () {
      full.textContent = document.fullscreenElement ? "Exit full screen" : "Full screen";
      setTimeout(function () { mm.fit(); }, 100);
    });
  }
})();
