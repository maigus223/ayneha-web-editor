/* AYNEHA Editor - logique de l'application
   Base : Quill (BSD-3-Clause). Export image : html-to-image (MIT).
   Par Mahamadou Issiaka Maïga (Maïgus). */
(function () {
  'use strict';
  var C = window.EDITOR_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var isAndroid = typeof window.AndroidBridge !== 'undefined';

  /* ---------------- Thème ---------------- */
  (function applyTheme() {
    var t = C.theme, r = document.documentElement.style;
    r.setProperty('--night', t.night); r.setProperty('--night-deep', t.nightDeep); r.setProperty('--night-soft', t.nightSoft);
    r.setProperty('--orange', t.orange); r.setProperty('--orange-soft', t.orangeSoft);
    r.setProperty('--paper', t.paper); r.setProperty('--ink', t.ink); r.setProperty('--link', t.link);
    r.setProperty('--script-font', "'" + C.fontFamily + "'");
    $('#logo').textContent = C.logoChar;
    $('#app-name').textContent = C.displayName || C.appName;
    document.title = C.displayName || C.appName;
  })();

  /* ---------------- Langue ---------------- */
  var S = {
    fr: {
      tagline: "Écrire en " + C.scriptName + ", hors ligne", help: "Infos+ : à quoi sert chaque bouton", menu: "Menu fichier", file: "Fichier",
      undo: "Annuler", redo: "Rétablir", direction: "Sens de la ligne : " + C.scriptName + " (droite à gauche) ou latin (gauche à droite)",
      flip: "Retourner l'ordre des lignes sélectionnées (texte collé à l'envers)", pasteFlipped: "Texte retourné pour WhatsApp détecté : remis dans le bon ordre", flipped: "Ordre des lignes retourné",
      size: "Taille du texte (12 à 72)", sizeDown: "Diminuer la taille de 1", sizeUp: "Augmenter la taille de 1", sizePresets: "Tailles toutes prêtes", color: "Couleur du texte", highlight: "Surligner", align: "Alignement",
      listNum: "Liste numérotée", listBullet: "Liste à puces", image: "Insérer une image",
      bold: "Gras (usage artistique)", italic: "Italique (usage artistique)",
      verse: "Insérer le numéro de verset suivant", verseReset: "Remettre le compteur de versets à 1",
      keyboard: "Clavier " + C.scriptName, reading: "Mode lecture (plein écran)", exportPdf: "Exporter en PDF",
      kLetters: "Lettres", kDigits: "Chiffres", kHide: "Masquer", exitReading: "Quitter la lecture",
      variantsHint: "Touchez une lettre : ses variantes s'affichent ici",
      placeholder: "Écrivez ou collez votre texte " + C.scriptName + " ici...",
      newText: "Nouveau document", newTextSub: "Texte mis en forme, de droite à gauche",
      newDict: "Nouveau dictionnaire", newDictSub: "Deux colonnes liées, tri " + C.scriptName + " ou latin",
      open: "Ouvrir un document", openSub: "Fichier .ayneha enregistré avec cet outil",
      save: "Enregistrer", saveSub: "Fichier .ayneha sur cet appareil, pour le rouvrir plus tard",
      exportPdfSub: "Police " + C.scriptName + " incluse, lisible partout",
      exportImage: "Exporter en image", exportImageSub: "PNG à partager sur les réseaux",
      exportTxt: "Exporter en texte brut", exportTxtSub: "Fichier .txt (la police est nécessaire pour le lire)",
      autosaves: "Sauvegardes automatiques", autosavesSub: "Toutes les 60 secondes, sur cet appareil",
      rename: "Renommer le document", privacy: "Confidentialité et licences", privacySub: "Aucune donnée ne quitte votre appareil",
      untitled: "Document", dictionary: "Dictionnaire", saved: "Enregistré", opened: "Document ouvert",
      badFile: "Ce fichier n'a pas été créé avec AYNEHA Editor.", confirmClose: "Fermer cet onglet ? Il reste dans les sauvegardes automatiques.",
      sortBy: "Trier par", colScript: C.scriptName, asc: "Croissant", desc: "Décroissant", sort: "Trier",
      addRow: "+ Ajouter une ligne", emptyDict: "Aucun mot pour l'instant. Ajoutez une ligne.",
      autosaveEmpty: "Aucune sauvegarde automatique pour l'instant.", restore: "Ouvrir",
      ok: "Valider", cancel: "Annuler", title: "Titre", printing: "Choisissez « Enregistrer en PDF » dans la fenêtre d'impression.",
      imageDone: "Image créée", imageWorking: "Création de l'image...", verseResetDone: "Compteur de versets remis à 1",
      chooseDict: "Quel dictionnaire ?", lastLine: "Le document doit garder au moins un onglet.",
      storageOff: "Sauvegarde locale indisponible dans ce navigateur : pensez à « Enregistrer ».",
      kbdTarget: "Placez d'abord le curseur dans le texte ou dans une case.",
      helpTitle: "Infos+ : le mode d'emploi", privacyTitle: "Confidentialité et licences",
      by: "By MAIGUS",
      authorLabel: "Votre nom complet ou pseudo (bas de page)", authorPlaceholder: "Ex. : Mahamadou Issiaka Maïga",
      authorHelp: "Affiché à gauche du bas de page de vos documents, à l'écran, en PDF et en image. 50 caractères maximum."
    },
    en: {
      tagline: "Write in " + C.scriptName + ", offline", help: "Infos+: what each button does", menu: "File menu", file: "File",
      undo: "Undo", redo: "Redo", direction: "Line direction: " + C.scriptName + " (right to left) or Latin (left to right)",
      flip: "Reverse the order of the selected lines (text pasted backwards)", pasteFlipped: "Text reversed for WhatsApp detected: put back in the right order", flipped: "Line order reversed",
      size: "Text size (12 to 72)", sizeDown: "Decrease size by 1", sizeUp: "Increase size by 1", sizePresets: "Ready-made sizes", color: "Text colour", highlight: "Highlight", align: "Alignment",
      listNum: "Numbered list", listBullet: "Bulleted list", image: "Insert an image",
      bold: "Bold (artistic use)", italic: "Italic (artistic use)",
      verse: "Insert the next verse number", verseReset: "Reset the verse counter to 1",
      keyboard: C.scriptName + " keyboard", reading: "Reading mode (full screen)", exportPdf: "Export to PDF",
      kLetters: "Letters", kDigits: "Digits", kHide: "Hide", exitReading: "Exit reading",
      variantsHint: "Tap a letter: its variants appear here",
      placeholder: "Type or paste your " + C.scriptName + " text here...",
      newText: "New document", newTextSub: "Formatted text, right to left",
      newDict: "New dictionary", newDictSub: "Two linked columns, " + C.scriptName + " or Latin sorting",
      open: "Open a document", openSub: ".ayneha file saved with this tool",
      save: "Save", saveSub: ".ayneha file on this device, to reopen later",
      exportPdfSub: C.scriptName + " font included, readable anywhere",
      exportImage: "Export as image", exportImageSub: "PNG to share on social media",
      exportTxt: "Export as plain text", exportTxtSub: ".txt file (the font is needed to read it)",
      autosaves: "Automatic backups", autosavesSub: "Every 60 seconds, on this device",
      rename: "Rename document", privacy: "Privacy and licences", privacySub: "No data leaves your device",
      untitled: "Document", dictionary: "Dictionary", saved: "Saved", opened: "Document opened",
      badFile: "This file was not created with AYNEHA Editor.", confirmClose: "Close this tab? It stays in the automatic backups.",
      sortBy: "Sort by", colScript: C.scriptName, asc: "Ascending", desc: "Descending", sort: "Sort",
      addRow: "+ Add a row", emptyDict: "No words yet. Add a row.",
      autosaveEmpty: "No automatic backup yet.", restore: "Open",
      ok: "OK", cancel: "Cancel", title: "Title", printing: "Choose \"Save as PDF\" in the print window.",
      imageDone: "Image created", imageWorking: "Creating the image...", verseResetDone: "Verse counter reset to 1",
      chooseDict: "Which dictionary?", lastLine: "The document must keep at least one tab.",
      storageOff: "Local backup is unavailable in this browser: remember to \"Save\".",
      kbdTarget: "First place the cursor in the text or in a cell.",
      helpTitle: "Infos+: user guide", privacyTitle: "Privacy and licences",
      by: "By MAIGUS",
      authorLabel: "Your full name or nickname (footer)", authorPlaceholder: "E.g.: Mahamadou Issiaka Maïga",
      authorHelp: "Shown on the left of your documents' footer, on screen, in PDF and in images. 50 characters maximum."
    }
  };
  var lang = 'fr';
  try { lang = localStorage.getItem('editor.lang') || 'fr'; } catch (e) {}
  function t(k) { return (S[lang] && S[lang][k]) || S.fr[k] || k; }

  /* ---------------- Icônes ---------------- */
  var ICONS = {
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 3.9"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4h4"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7 14h10"/>',
    read: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 16v-4h1.3a1.2 1.2 0 0 1 0 2.4H8.5M13 12v4h.9a2 2 0 0 0 0-4zM17 12h-1.5v4M15.5 14h1.2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    dict: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M12 7v8M8.5 9h7"/>',
    open: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    save: '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v6h8V3M7 21v-7h10v7"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',
    txt: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 12h7M12 12v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    dir: '<path d="M20 7H6M10 3 6 7l4 4M4 17h14M14 13l4 4-4 4"/>',
    flip: '<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>',
    backspace: '<path d="M21 6H9l-6 6 6 6h12z"/><path d="m12 9 6 6M18 9l-6 6"/>',
    enter: '<path d="M20 5v6a3 3 0 0 1-3 3H5"/><path d="m9 10-4 4 4 4"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
  }
  function fillIcons(root) {
    $$('svg[data-icon]', root).forEach(function (el) {
      var w = document.createElement('span'); w.innerHTML = svg(el.getAttribute('data-icon'));
      el.replaceWith(w.firstChild);
    });
  }
  fillIcons(document);

  /* ---------------- Écriture : tri et chiffres ---------------- */
  var RANK = {};
  (function buildRanks() {
    C.vowels.forEach(function (v, i) {
      RANK[v.code] = [i, 0];
      v.variants.forEach(function (x, j) { RANK[x[0]] = [i, j + 1]; });
    });
    C.consonants.forEach(function (c, i) {
      RANK[c.code] = [100 + i, 0];
      c.variants.forEach(function (x, j) { RANK[x[0]] = [100 + i, j + 1]; });
    });
    C.digits.forEach(function (d, i) { RANK[d] = [500 + i, 0]; });
  })();
  function normCp(cp) {
    if (cp >= C.altRangeStart && cp <= C.altRangeEnd) return cp - C.altRangeStart + C.mainRangeStart;
    return cp;
  }
  function collKeys(str) {
    var p = [], s = [];
    Array.from(str.trim()).forEach(function (ch) {
      var cp = normCp(ch.codePointAt(0));
      if (ch === ' ' || ch === ' ') { p.push(-1); s.push(0); return; }
      var r = RANK[cp];
      if (r) { p.push(r[0]); s.push(r[1]); } else { p.push(10000 + cp); s.push(0); }
    });
    return [p, s];
  }
  function cmpArr(a, b) {
    for (var i = 0; i < Math.min(a.length, b.length); i++) { if (a[i] !== b[i]) return a[i] - b[i]; }
    return a.length - b.length;
  }
  function scriptCompare(a, b) {
    var ka = collKeys(a), kb = collKeys(b);
    return cmpArr(ka[0], kb[0]) || cmpArr(ka[1], kb[1]);
  }
  function toScriptNumber(n) {
    return String(n).split('').map(function (d) { return String.fromCodePoint(C.digits[+d]); }).join('');
  }
  function isScriptChar(cp) {
    cp = normCp(cp);
    return cp >= C.mainRangeStart && cp <= C.mainRangeStart + 0xFF;
  }

  /* ---------------- Stockage local (IndexedDB) ---------------- */
  var DB = {
    db: null, ok: false,
    open: function () {
      return new Promise(function (res) {
        try {
          var rq = indexedDB.open('ayneha-editor', 1);
          rq.onupgradeneeded = function () {
            var d = rq.result;
            if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
            if (!d.objectStoreNames.contains('snaps')) d.createObjectStore('snaps', { keyPath: 'id', autoIncrement: true });
          };
          rq.onsuccess = function () { DB.db = rq.result; DB.ok = true; res(true); };
          rq.onerror = function () { res(false); };
        } catch (e) { res(false); }
      });
    },
    tx: function (store, mode, fn) {
      return new Promise(function (res, rej) {
        if (!DB.ok) { res(null); return; }
        try {
          var tr = DB.db.transaction(store, mode), st = tr.objectStore(store), out = fn(st);
          tr.oncomplete = function () { res(out && out.result !== undefined ? out.result : null); };
          tr.onerror = function () { rej(tr.error); };
        } catch (e) { rej(e); }
      });
    },
    get: function (k) { return DB.tx('kv', 'readonly', function (s) { return s.get(k); }); },
    set: function (k, v) { return DB.tx('kv', 'readwrite', function (s) { return s.put(v, k); }); },
    addSnap: function (v) { return DB.tx('snaps', 'readwrite', function (s) { return s.add(v); }); },
    allSnaps: function () { return DB.tx('snaps', 'readonly', function (s) { return s.getAll(); }); },
    delSnap: function (id) { return DB.tx('snaps', 'readwrite', function (s) { return s.delete(id); }); }
  };

  /* ---------------- État ---------------- */
  var state = { docs: [], active: null, dirty: false, verse: 1 };
  var uid = function () { return 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  function newTextDelta() { return { ops: [{ insert: '\n', attributes: { direction: 'rtl', align: 'right' } }] }; }
  function makeText(title) {
    return { id: uid(), type: 'text', title: title || nextTitle(t('untitled')), delta: newTextDelta(), verse: 1, updated: Date.now() };
  }
  function makeDict(dictId) {
    var d = C.dictionaries.filter(function (x) { return x.id === dictId; })[0] || C.dictionaries[0];
    return { id: uid(), type: 'dict', dictId: d.id, title: d.label[lang], rows: [{ s: '', o: '' }], sortCol: 's', sortDir: 'asc', updated: Date.now() };
  }
  function nextTitle(base) {
    var n = 1, names = state.docs.map(function (d) { return d.title; });
    while (names.indexOf(base + ' ' + n) >= 0) n++;
    return base + ' ' + n;
  }
  function activeDoc() { return state.docs.filter(function (d) { return d.id === state.active; })[0]; }
  function markDirty() { state.dirty = true; var d = activeDoc(); if (d) d.updated = Date.now(); }

  /* ---------------- Quill ---------------- */
  // Image avec un petit champ de description en dessous (latin ou écriture)
  var EmbedBlot = Quill.import('parchment').EmbedBlot;
  var CAP_EVENTS = ['keydown', 'keyup', 'keypress', 'beforeinput', 'input', 'compositionstart', 'compositionupdate', 'compositionend', 'paste', 'copy', 'cut', 'drop', 'dragstart'];
  function capHasScript(v) { return Array.from(v || '').some(function (ch) { return isScriptChar(ch.codePointAt(0)); }); }
  // Pendant la saisie, aucun attribut n'est modifié (sinon l'éditeur reprendrait
  // le curseur) ; seul le sens d'écriture change, une fois, quand il le faut.
  function capDir(inp) {
    var rtl = capHasScript(inp.value);
    if (rtl === inp.classList.contains('cap-rtl')) return;
    var pos = inp.selectionStart;
    inp.classList.toggle('cap-rtl', rtl);
    setTimeout(function () { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) {} }, 0);
  }
  class AynehaImage extends EmbedBlot {
    static create(value) {
      var node = super.create();
      node.setAttribute('contenteditable', 'false');
      var src = typeof value === 'string' ? value : (value && value.src) || '';
      var cap = value && typeof value === 'object' ? (value.cap || '') : '';
      var img = document.createElement('img'); img.setAttribute('src', src); img.setAttribute('alt', cap);
      var inp = document.createElement('input');
      inp.type = 'text'; inp.className = 'img-cap'; inp.maxLength = 200; inp.spellcheck = false;
      inp.setAttribute('value', cap); inp.value = cap;
      inp.setAttribute('placeholder', window.__capPlaceholder ? window.__capPlaceholder() : '');
      CAP_EVENTS.forEach(function (ev) {
        inp.addEventListener(ev, function (e) {
          e.stopPropagation();
          if (ev === 'keydown' && e.key === 'Enter') { e.preventDefault(); inp.blur(); }
        });
      });
      inp.addEventListener('input', function () { capDir(inp); if (window.__capChanged) window.__capChanged(inp); });
      inp.addEventListener('focus', function () { if (window.__capFocus) window.__capFocus(inp); });
      node.appendChild(img); node.appendChild(inp);
      inp.classList.toggle('cap-rtl', capHasScript(cap));
      return node;
    }
    static value(node) {
      var img = node.querySelector('img'), inp = node.querySelector('input');
      return { src: img ? img.getAttribute('src') : '', cap: inp ? (inp.value || '') : '' };
    }
    static formats(node) {
      var img = node.querySelector('img'), f = {};
      if (img && img.hasAttribute('width')) f.width = img.getAttribute('width');
      return f;
    }
    format(name, value) {
      if (name === 'width') {
        var img = this.domNode.querySelector('img');
        if (value) img.setAttribute('width', value); else img.removeAttribute('width');
      } else super.format(name, value);
    }
  }
  AynehaImage.blotName = 'image'; AynehaImage.tagName = 'SPAN'; AynehaImage.className = 'ql-figure';
  Quill.register(AynehaImage, true);
  function figOf(img) { return img && img.closest ? img.closest('.ql-figure') : null; }
  var Size = Quill.import('attributors/style/size');
  // Toutes les tailles de 12 à 72, par pas de 1
  Size.whitelist = []; for (var _z = 12; _z <= 72; _z++) Size.whitelist.push(_z + 'px');
  Quill.register(Size, true);
  var quill = new Quill('#editor', {
    theme: 'snow',
    placeholder: t('placeholder'),
    modules: {
      toolbar: { container: '#toolbar', handlers: { image: imageHandler } },
      history: { delay: 700, maxStack: 400, userOnly: true }
    }
  });
  var lastRange = { index: 0, length: 0 };
  var lastTarget = 'editor';
  quill.on('selection-change', function (r) {
    var ae = document.activeElement;
    if (ae && ae.classList && ae.classList.contains('img-cap')) return; // on écrit dans une description d'image
    if (r) { lastRange = r; lastTarget = 'editor'; }
  });
  var autoDirTimer = null;
  quill.on('text-change', function (delta, old, source) {
    if (source === 'user') { markDirty(); clearTimeout(autoDirTimer); autoDirTimer = setTimeout(function () { autoDirection(); normalizeImages(); fitLines(); }, 250); }
    else requestAnimationFrame(fitLines);
  });
  quill.on('editor-change', updateToolbarState);

  // Sens automatique de chaque ligne : une ligne en écriture passe en droite à gauche
  // (utile après un collage depuis le transcripteur), une ligne purement latine repasse
  // en gauche à droite.
  function autoDirection() {
    var lines = quill.getLines(0, quill.getLength());
    lines.forEach(function (line) {
      var fmt = line.formats();
      var idx = quill.getIndex(line);
      var txt = quill.getText(idx, line.length());
      var script = 0, latin = 0;
      Array.from(txt).forEach(function (ch) {
        var cp = ch.codePointAt(0);
        if (isScriptChar(cp)) script++; else if (/\p{L}/u.test(ch)) latin++;
      });
      if (fmt.direction !== 'rtl' && script > 0 && script >= latin) quill.formatLine(idx, 1, { direction: 'rtl', align: 'right' }, 'api');
      // une ligne purement latine ne doit pas être inversée lettre par lettre
      else if (fmt.direction === 'rtl' && script === 0 && latin > 0) quill.formatLine(idx, 1, { direction: false, align: false }, 'api');
    });
  }
  // Une image ne partage jamais sa ligne avec du texte ; deux images peuvent se suivre.
  function normalizeImages() {
    for (var pass = 0; pass < 200; pass++) {
      var changed = false;
      var imgs = Array.prototype.slice.call(quill.root.querySelectorAll('.ql-figure')).reverse();
      for (var k = 0; k < imgs.length; k++) {
        var b = Quill.find(imgs[k]); if (!b) continue;
        var i = quill.getIndex(b);
        var line = quill.getLine(i)[0], lf = line ? line.formats() : {};
        var after = quill.getContents(i + 1, 1).ops[0];
        if (after && typeof after.insert === 'string' && after.insert !== '\n') {
          if (/^\s$/.test(after.insert)) quill.deleteText(i + 1, 1, 'api');
          else quill.insertText(i + 1, '\n', lf, 'api');
          changed = true;
        }
        if (i > 0) {
          var before = quill.getContents(i - 1, 1).ops[0];
          if (before && typeof before.insert === 'string' && before.insert !== '\n') {
            if (/^\s$/.test(before.insert)) quill.deleteText(i - 1, 1, 'api');
            else quill.insertText(i, '\n', lf, 'api');
            changed = true;
          }
        }
        if (changed) break;
      }
      if (!changed) break;
    }
    if (imgSel) requestAnimationFrame(placeImgBox);
  }
  // Interligne proportionnel : si toute une ligne est en taille choisie, la ligne
  // prend la taille de ses plus grandes lettres ; s'il reste du texte en taille
  // automatique, la taille automatique sert de base.
  function fitLines() {
    $$('p, li, h1, h2, h3', quill.root).forEach(function (blk) {
      var want = '';
      if (!blk.querySelector('img')) {
        var walker = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT), n, max = 0, bare = false, any = false;
        while ((n = walker.nextNode())) {
          if (!n.nodeValue || !n.nodeValue.replace(/\uFEFF/g, '').length) continue;
          any = true;
          var el = n.parentElement, sz = 0;
          while (el && el !== blk) { if (el.style && el.style.fontSize) { sz = parseFloat(el.style.fontSize); break; } el = el.parentElement; }
          if (!sz) { bare = true; break; }
          if (sz > max) max = sz;
        }
        if (any && !bare && max) want = max + 'px';
      }
      if ((blk.style.getPropertyValue('--line-fs') || '') !== want) {
        if (want) blk.style.setProperty('--line-fs', want); else blk.style.removeProperty('--line-fs');
      }
    });
  }
  function updateToolbarState() {
    var r = quill.getSelection();
    if (!r) return;
    var f = quill.getFormat(r);
    $('#tb-dir').classList.toggle('on', f.direction === 'rtl');
  }
  function imageHandler() {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function () {
      var f = inp.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1400, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
          var cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          var url = cv.toDataURL('image/jpeg', 0.86);
          var r = quill.getSelection(true) || lastRange;
          quill.insertEmbed(r.index, 'image', url, 'user');
          var leaf = quill.getLeaf(r.index + 1)[0];
          if (leaf && leaf.domNode && leaf.domNode.classList && leaf.domNode.classList.contains('ql-figure')) {
            var w = Math.min(cv.width, Math.round(quill.root.clientWidth * 0.6));
            var im = leaf.domNode.querySelector('img');
            im.setAttribute('width', String(w));
            quill.update('user'); normalizeImages();
            setTimeout(function () { showImgBox(im); }, 60);
          }
          quill.setSelection(r.index + 1, 0);
        };
        img.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    inp.click();
  }

  /* ---------------- Page A4 : même mise en page à l'écran et en PDF ---------------- */
  var pageZoom = 1;
  (function setupPage() {
    var page = $('#page'), wrap = document.createElement('div'); wrap.id = 'page-wrap';
    page.parentNode.insertBefore(wrap, page); wrap.appendChild(page);
  })();
  function fitPage() {
    var page = $('#page'), wrap = $('#page-wrap'), ws = $('#workspace');
    var cs = getComputedStyle(ws);
    var avail = ws.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var pw = page.offsetWidth;
    pageZoom = Math.min(1, avail / pw);
    page.style.transform = pageZoom < 1 ? 'scale(' + pageZoom + ')' : '';
    wrap.style.width = (pw * pageZoom) + 'px';
    wrap.style.height = (page.offsetHeight * pageZoom) + 'px';
    if (typeof placeImgBox === 'function' && imgSel) placeImgBox();
  }
  window.addEventListener('resize', fitPage);
  if (window.ResizeObserver) new ResizeObserver(function () { fitPage(); }).observe($('#page'));

  /* ---------------- Déplacer et redimensionner les images ---------------- */
  var imgSel = null;
  var imgBox = document.createElement('div'); imgBox.className = 'img-box'; imgBox.hidden = true;
  imgBox.innerHTML =
    '<div class="img-bar">' +
      '<button type="button" data-a="left" class="ib"></button>' +
      '<button type="button" data-a="center" class="ib"></button>' +
      '<button type="button" data-a="right" class="ib"></button>' +
      '<button type="button" data-a="move" class="ib move"></button>' +
      '<button type="button" data-a="del" class="ib del"></button>' +
    '</div>' +
    '<span class="img-h hl" data-h="l"></span><span class="img-h hr" data-h="r"></span>' +
    '<span class="img-size"></span>';
  document.body.appendChild(imgBox);
  var IB_ICONS = {
    left: '<path d="M4 5h16M4 19h16"/><rect x="4" y="8.5" width="7" height="7" rx="1"/><path d="M14 10h6M14 14h6"/>',
    center: '<path d="M4 5h16M4 19h16"/><rect x="8.5" y="8.5" width="7" height="7" rx="1"/>',
    right: '<path d="M4 5h16M4 19h16"/><rect x="13" y="8.5" width="7" height="7" rx="1"/><path d="M4 10h6M4 14h6"/>',
    move: '<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
    del: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
  };
  $$('.ib', imgBox).forEach(function (b) {
    var a = b.getAttribute('data-a');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + IB_ICONS[a] + '</svg>';
  });
  function imgTitles() {
    var T = lang === 'fr'
      ? { left: "Ligne d'images à gauche", center: "Ligne d'images au centre", right: "Ligne d'images à droite", move: "Maintenir et glisser pour déplacer l'image", del: "Supprimer l'image" }
      : { left: "Image line on the left", center: "Image line in the centre", right: "Image line on the right", move: "Hold and drag to move the image", del: "Delete the image" };
    $$('.ib', imgBox).forEach(function (b) { var v = T[b.getAttribute('data-a')]; b.title = v; b.setAttribute('aria-label', v); });
    $$('.img-h', imgBox).forEach(function (h) { h.title = lang === 'fr' ? "Glisser pour agrandir ou réduire" : "Drag to enlarge or reduce"; });
  }
  function placeImgBox() {
    if (!imgSel || !imgSel.isConnected) { hideImgBox(); return; }
    var r = imgSel.getBoundingClientRect(), pr = $('#page').getBoundingClientRect(), wr = $('#workspace').getBoundingClientRect();
    imgBox.style.left = r.left + 'px'; imgBox.style.top = r.top + 'px';
    imgBox.style.width = r.width + 'px'; imgBox.style.height = r.height + 'px';
    imgBox.style.visibility = (r.bottom < wr.top || r.top > wr.bottom) ? 'hidden' : '';
    imgBox.querySelector('.img-size').textContent = imgSel.offsetWidth + ' px';
    // la barre d'outils de l'image reste dans la page et sous la barre d'outils
    var bar = imgBox.querySelector('.img-bar'), bw = bar.offsetWidth || 200;
    var center = r.left + r.width / 2;
    var c2 = Math.max(pr.left + bw / 2 + 6, Math.min(pr.right - bw / 2 - 6, center));
    bar.style.left = (r.width / 2 + (c2 - center)) + 'px';
    bar.style.top = (r.top - wr.top < 56) ? (Math.min(r.height, wr.bottom - r.top - 60) + 10) + 'px' : '-50px';
    var al = imgAlign(imgSel);
    $$('.ib', imgBox).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-a') === al); });
  }
  function showImgBox(img) {
    if (document.body.classList.contains('reading')) return;
    imgSel = img; imgTitles(); imgBox.hidden = false; placeImgBox();
  }
  function hideImgBox() { imgSel = null; imgBox.hidden = true; }
  function imgAlign(img) {
    var b = Quill.find(figOf(img)); if (!b) return 'left';
    var f = quill.getLine(quill.getIndex(b))[0].formats();
    return f.align || (f.direction === 'rtl' ? 'right' : 'left');
  }
  function imgIndex(img) { var f = figOf(img), b = f && Quill.find(f); return b ? quill.getIndex(b) : -1; }
  function imgChanged() { quill.update('user'); markDirty(); placeImgBox(); }
  quill.root.addEventListener('click', function (e) {
    if (e.target.tagName === 'IMG') { showImgBox(e.target); e.preventDefault(); }
    else hideImgBox();
  });
  quill.on('text-change', function () { if (imgSel) requestAnimationFrame(placeImgBox); });
  window.addEventListener('resize', function () { if (imgSel) placeImgBox(); });
  $('#workspace').addEventListener('scroll', function () { if (imgSel) placeImgBox(); });
  document.addEventListener('pointerdown', function (e) {
    if (imgSel && !imgBox.contains(e.target) && e.target !== imgSel) hideImgBox();
  });
  // Boutons : position et suppression
  $$('.ib', imgBox).forEach(function (b) {
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () {
      if (!imgSel) return;
      var a = b.getAttribute('data-a');
      if (a === 'del') { var i = imgIndex(imgSel); if (i >= 0) quill.deleteText(i, 1, 'user'); hideImgBox(); return; }
      if (a === 'move') return;
      var bi = Quill.find(figOf(imgSel)); if (!bi) return;
      var idx = quill.getIndex(bi), lf = quill.getLine(idx)[0].formats();
      // Quill n'accepte pas « align: left » : une ligne d'images à gauche
      // devient simplement une ligne de gauche à droite sans alignement.
      if (a === 'left') quill.formatLine(idx, 1, { direction: false, align: false }, 'user');
      else quill.formatLine(idx, 1, 'align', a, 'user');
      imgSel.removeAttribute('data-align');
      markDirty(); requestAnimationFrame(placeImgBox);
    });
  });
  // Poignées : redimensionner (souris et doigt)
  $$('.img-h', imgBox).forEach(function (h) {
    h.addEventListener('pointerdown', function (e) {
      if (!imgSel) return;
      e.preventDefault(); e.stopPropagation();
      h.setPointerCapture(e.pointerId);
      var side = h.getAttribute('data-h'), x0 = e.clientX, w0 = imgSel.offsetWidth;
      var maxW = quill.root.clientWidth - 20;
      var mv = function (ev) {
        var dx = (ev.clientX - x0) / pageZoom, w = side === 'r' ? w0 + dx : w0 - dx;
        if (imgAlign(imgSel) === 'center') w = side === 'r' ? w0 + 2 * dx : w0 - 2 * dx;
        w = Math.max(40, Math.min(maxW, Math.round(w)));
        imgSel.setAttribute('width', String(w)); imgSel.removeAttribute('height');
        placeImgBox();
      };
      var up = function () {
        h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
        imgChanged();
      };
      h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
    });
  });
  // Bouton croix fléchée : maintenir et glisser l'image à un autre endroit du texte
  (function moveHandle() {
    var mb = imgBox.querySelector('.ib.move');
    var ghost = document.createElement('div'); ghost.className = 'img-ghost'; ghost.hidden = true; document.body.appendChild(ghost);
    var caret = document.createElement('div'); caret.className = 'img-caret'; caret.hidden = true; document.body.appendChild(caret);
    function indexAt(x, y) {
      var node, off;
      if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(x, y); if (!r) return -1; node = r.startContainer; off = r.startOffset; }
      else if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(x, y); if (!p) return -1; node = p.offsetNode; off = p.offset; }
      else return -1;
      if (!quill.root.contains(node)) return -1;
      var blot = Quill.find(node, true); if (!blot) return -1;
      var idx = quill.getIndex(blot);
      if (node.nodeType === 3) idx += off;
      return Math.min(idx, quill.getLength() - 1);
    }
    mb.addEventListener('pointerdown', function (e) {
      if (!imgSel) return;
      e.preventDefault(); e.stopPropagation();
      mb.setPointerCapture(e.pointerId);
      var img = imgSel, target = -1;
      ghost.style.backgroundImage = 'url(' + img.src + ')'; ghost.hidden = false;
      imgBox.classList.add('dragging');
      var mv = function (ev) {
        ghost.style.left = (ev.clientX + 10) + 'px'; ghost.style.top = (ev.clientY + 10) + 'px';
        target = indexAt(ev.clientX, ev.clientY);
        if (target >= 0) {
          var b = quill.getBounds(target), qr = quill.root.getBoundingClientRect();
          caret.hidden = false;
          caret.style.left = (qr.left + b.left) + 'px'; caret.style.top = (qr.top + b.top) + 'px'; caret.style.height = Math.max(18, b.height) + 'px';
        } else caret.hidden = true;
        // défilement automatique près des bords
        var ws = $('#workspace'), wr = ws.getBoundingClientRect();
        if (ev.clientY < wr.top + 40) ws.scrollTop -= 14; else if (ev.clientY > wr.bottom - 40) ws.scrollTop += 14;
      };
      var up = function () {
        mb.removeEventListener('pointermove', mv); mb.removeEventListener('pointerup', up); mb.removeEventListener('pointercancel', up);
        ghost.hidden = true; caret.hidden = true; imgBox.classList.remove('dragging');
        var from = imgIndex(img);
        if (target < 0 || from < 0 || target === from || target === from + 1) { placeImgBox(); return; }
        var fig = figOf(img), attrs = AynehaImage.formats(fig), val = AynehaImage.value(fig);
        quill.deleteText(from, 1, 'user');
        var to = target > from ? target - 1 : target;
        quill.insertEmbed(to, 'image', val, 'user');
        var leaf = quill.getLeaf(to + 1)[0];
        if (leaf && leaf.domNode && leaf.domNode.classList && leaf.domNode.classList.contains('ql-figure')) {
          var moved = leaf.domNode.querySelector('img');
          if (attrs.width) moved.setAttribute('width', attrs.width);
          quill.update('user'); markDirty();
          normalizeImages();
          showImgBox(moved);
        } else hideImgBox();
      };
      mb.addEventListener('pointermove', mv); mb.addEventListener('pointerup', up); mb.addEventListener('pointercancel', up);
    });
  })();

  /* ---------------- Taille du texte : flèches haut/bas, saisie et tailles toutes prêtes ---------------- */
  var SZ_MIN = 12, SZ_MAX = 72;
  function currentSize(r) {
    r = r || quill.getSelection() || lastRange;
    var f = quill.getFormat(r);
    var v = Array.isArray(f.size) ? f.size[0] : f.size;
    if (v) return parseInt(v, 10);
    // pas de taille choisie : taille réelle affichée (40 en AYNEHA, 18 en latin...)
    var leaf = quill.getLeaf(r.index > 0 && r.length === 0 ? r.index : r.index + 1)[0];
    var node = leaf && leaf.domNode ? leaf.domNode : quill.root;
    if (node.nodeType === 3) node = node.parentElement;
    return Math.round(parseFloat(getComputedStyle(node).fontSize)) || 18;
  }
  function showSize() {
    var inp = $('#sz-val'); if (document.activeElement === inp) return;
    inp.value = Math.max(SZ_MIN, Math.min(SZ_MAX, currentSize()));
  }
  function applySize(n) {
    n = Math.max(SZ_MIN, Math.min(SZ_MAX, Math.round(n)));
    var r = quill.getSelection() || lastRange;
    if (r.length) quill.formatText(r.index, r.length, 'size', n + 'px', 'user');
    else { quill.setSelection(r.index, 0, 'silent'); quill.format('size', n + 'px', 'user'); }
    $('#sz-val').value = n;
    markDirty();
  }
  ['sz-down', 'sz-up'].forEach(function (id) {
    var b = $('#' + id), step = id === 'sz-up' ? 1 : -1, timer = null, rep = null;
    var once = function () { applySize(parseInt($('#sz-val').value, 10) + step || currentSize() + step); };
    var stop = function () { clearTimeout(timer); clearInterval(rep); timer = rep = null; };
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); once();
      // maintenir le doigt : la taille continue de monter ou descendre
      timer = setTimeout(function () { rep = setInterval(once, 90); }, 450);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, stop); });
  });
  (function sizeInput() {
    var inp = $('#sz-val');
    var commit = function () {
      var n = parseInt(inp.value, 10);
      if (isNaN(n)) { showSize(); return; }
      quill.setSelection(lastRange.index, lastRange.length, 'silent');
      applySize(n);
    };
    inp.addEventListener('change', commit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); commit(); quill.focus(); } });
    inp.addEventListener('blur', function () { setTimeout(showSize, 0); });
  })();
  quill.on('editor-change', function () { showSize(); });

  /* ---------------- Description des images ---------------- */
  window.__capPlaceholder = function () { return lang === 'fr' ? "Description de l'image (latin ou " + C.scriptName + ")" : "Image description (Latin or " + C.scriptName + ")"; };
  window.__capChanged = function () { markDirty(); };
  window.__capFocus = function (inp) {
    lastTarget = inp; hideImgBox();
    if (document.body.classList.contains('kbd-open')) inp.setAttribute('inputmode', 'none'); else inp.removeAttribute('inputmode');
  };
  function refreshCapPlaceholders() { $$('input.img-cap', quill.root).forEach(function (i) { i.setAttribute('placeholder', window.__capPlaceholder()); }); }
  // Une image collée depuis ailleurs devient une image AYNEHA avec sa description
  (function () {
    var Delta = Quill.import('delta');
    quill.clipboard.addMatcher('IMG', function (node) {
      return new Delta().insert({ image: { src: node.getAttribute('src') || '', cap: node.getAttribute('alt') || '' } });
    });
  })();

  /* ---------------- Texte collé déjà retourné (copie « pour WhatsApp / Word ») ---------------- */
  // Le transcripteur propose une copie déjà retournée pour les applications sans RTL.
  // Ici l'éditeur fait lui-même le RTL : un tel texte est remis en ordre de lecture.
  var MIRROR = { '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<' };
  function isPunct(ch) {
    var cp = normCp(ch.codePointAt(0));
    return cp === 0xE060 || cp === 0xE061 || '.,;:!?⸮…'.indexOf(ch) >= 0;
  }
  function unreverseLine(line) {
    return line.split(' ').reverse().map(function (w) {
      return Array.from(w).reverse().map(function (c) { return c === '?' ? '⸮' : (MIRROR[c] || c); }).join('');
    }).join(' ');
  }
  function looksReversed(text) {
    var start = 0, end = 0;
    text.split('\n').forEach(function (line) {
      if (!capHasScript(line)) return;
      line.split(/\s+/).filter(Boolean).forEach(function (w) {
        var ch = Array.from(w);
        if (!capHasScript(w)) return;
        if (isPunct(ch[0])) start++;
        if (isPunct(ch[ch.length - 1])) end++;
      });
      if (line.indexOf('⸮') >= 0) end += 2;
    });
    return start > end;
  }
  quill.root.addEventListener('paste', function (e) {
    var cd = e.clipboardData; if (!cd) return;
    var txt = cd.getData('text/plain');
    if (!txt || !capHasScript(txt) || !looksReversed(txt)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var fixed = txt.replace(/\r/g, '').split('\n').map(function (l) { return capHasScript(l) ? unreverseLine(l) : l; }).join('\n');
    var r = quill.getSelection(true) || lastRange;
    if (r.length) quill.deleteText(r.index, r.length, 'user');
    quill.insertText(r.index, fixed, 'user');
    quill.setSelection(r.index + fixed.length, 0, 'user');
    toast(t('pasteFlipped'));
  }, true);
  // Bouton : retourner à la main les lignes sélectionnées
  $('#tb-flip').onclick = function () {
    var r = quill.getSelection(true) || lastRange;
    var lines = quill.getLines(r.index, Math.max(r.length, 1));
    lines.slice().reverse().forEach(function (line) {
      if (line.domNode.querySelector('img')) return;
      var idx = quill.getIndex(line), len = line.length() - 1;
      if (len <= 0) return;
      var txt = quill.getText(idx, len), fmt = quill.getFormat(idx, 1);
      delete fmt.direction; delete fmt.align; delete fmt.list; delete fmt.indent;
      quill.deleteText(idx, len, 'user');
      quill.insertText(idx, unreverseLine(txt), fmt, 'user');
    });
    toast(t('flipped'));
  };

  /* ---------------- Barre d'outils maison ---------------- */
  $('#dir-glyph').textContent = String.fromCodePoint(C.vowels[0].code);
  $('#tb-undo').onclick = function () { quill.history.undo(); };
  $('#tb-redo').onclick = function () { quill.history.redo(); };
  $('#tb-dir').onclick = function () {
    var r = quill.getSelection(true) || lastRange;
    var f = quill.getFormat(r);
    if (f.direction === 'rtl') quill.formatLine(r.index, r.length, { direction: false, align: false }, 'user');
    else quill.formatLine(r.index, r.length, { direction: 'rtl', align: 'right' }, 'user');
    updateToolbarState();
  };
  function refreshVerseLabel() {
    var d = activeDoc();
    $('#verse-next').textContent = toScriptNumber(d && d.verse ? d.verse : 1);
  }
  $('#tb-verse').onclick = function () {
    var d = activeDoc(); if (!d || d.type !== 'text') return;
    var r = quill.getSelection(true) || lastRange;
    var s = toScriptNumber(d.verse || 1) + '. ';
    quill.insertText(r.index, s, 'user');
    quill.setSelection(r.index + s.length, 0);
    d.verse = (d.verse || 1) + 1; markDirty(); refreshVerseLabel();
  };
  $('#tb-verse-reset').onclick = function () {
    var d = activeDoc(); if (!d) return;
    d.verse = 1; markDirty(); refreshVerseLabel(); toast(t('verseResetDone'));
  };
  $('#tb-kbd').onclick = function () { setKeyboard(!document.body.classList.contains('kbd-open')); };
  $('#tb-read').onclick = enterReading;
  $('#tb-pdf').onclick = exportPdf;
  $('#exit-reading').onclick = exitReading;
  $('#btn-menu').onclick = openFileMenu;
  $('#btn-help').onclick = openHelp;
  $('#btn-lang').onclick = function () {
    lang = lang === 'fr' ? 'en' : 'fr';
    try { localStorage.setItem('editor.lang', lang); } catch (e) {}
    applyI18n(); renderTabs(); refreshCapPlaceholders(); if (activeDoc() && activeDoc().type === 'dict') renderDict();
  };

  function applyI18n() {
    document.documentElement.lang = lang;
    $('#btn-lang').textContent = lang === 'fr' ? 'EN' : 'FR';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-title]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-title'));
      el.setAttribute('title', v); el.setAttribute('aria-label', v);
    });
    // Les boutons Quill reçoivent aussi leur info-bulle
    $$('#toolbar .ql-picker').forEach(function (p) {
      var sel = p.nextElementSibling;
      if (sel && sel.getAttribute('title')) p.setAttribute('title', sel.getAttribute('title'));
    });
    quill.root.setAttribute('data-placeholder', t('placeholder'));
    $('#variants').setAttribute('data-hint', t('variantsHint'));
    refreshFooter();
  }
  // Bas de page en deux parties : nom de l'utilisateur à gauche, lien du site à droite
  var author = '';
  try { author = (localStorage.getItem('editor.author') || '').slice(0, 50); } catch (e) {}
  function footerNode() {
    var box = document.createElement('div'); box.className = 'foot-split';
    var left = document.createElement('span'); left.className = 'foot-left'; left.textContent = author;
    var a = document.createElement('a'); a.className = 'foot-right lk'; a.href = C.site; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = C.site;
    if (isAndroid) a.addEventListener('click', function (e) { e.preventDefault(); try { AndroidBridge.openExternal(C.site); } catch (x) {} });
    box.appendChild(left); box.appendChild(a);
    return box;
  }
  function refreshFooter() {
    var foot = $('#page-footer'); foot.innerHTML = ''; foot.appendChild(footerNode());
  }
  function setAuthor(v) {
    author = (v || '').replace(/[\r\n]+/g, ' ').slice(0, 50);
    try { localStorage.setItem('editor.author', author); } catch (e) {}
    DB.set('author', author).catch(function () {});
    refreshFooter();
  }

  /* ---------------- Onglets ---------------- */
  function renderTabs() {
    var bar = $('#tabs'); bar.innerHTML = '';
    state.docs.forEach(function (d) {
      var b = document.createElement('button');
      b.className = 'tab' + (d.id === state.active ? ' active' : '');
      b.innerHTML = '<span class="tname"></span><span class="tclose" role="button" aria-label="x">×</span>';
      b.querySelector('.tname').textContent = (d.type === 'dict' ? '▤ ' : '') + d.title;
      b.onclick = function (e) {
        if (e.target.classList.contains('tclose')) { closeTab(d.id); return; }
        switchTo(d.id);
      };
      bar.appendChild(b);
    });
    var add = document.createElement('button');
    add.className = 'tab add'; add.textContent = '+'; add.title = t('newText');
    add.onclick = openNewMenu;
    bar.appendChild(add);
  }
  function syncCurrent() {
    var d = activeDoc();
    if (d && d.type === 'text') {
      // les descriptions d'images sont relues directement dans les champs
      try { quill.editor.delta = quill.editor.getDelta(); } catch (e) {}
      d.delta = quill.getContents();
    }
  }
  function switchTo(id) {
    hideImgBox();
    syncCurrent();
    state.active = id;
    var d = activeDoc();
    var isText = d.type === 'text';
    $('#text-view').hidden = !isText;
    $('#dict-view').hidden = isText;
    $('#toolbar-wrap').style.display = isText ? '' : 'none';
    if (isText) {
      quill.setContents(d.delta || newTextDelta(), 'api');
      quill.history.clear();
      normalizeImages(); fitLines();
      lastRange = { index: Math.max(0, quill.getLength() - 1), length: 0 };
      lastTarget = 'editor';
    } else {
      renderDict();
    }
    refreshVerseLabel();
    renderTabs();
    clearVariants();
  }
  function addDoc(d, focus) {
    syncCurrent();
    state.docs.push(d); markDirty();
    switchTo(d.id);
    if (focus && d.type === 'text') setTimeout(function () { quill.focus(); }, 50);
  }
  function closeTab(id) {
    if (state.docs.length === 1) { toast(t('lastLine')); return; }
    if (!window.confirm(t('confirmClose'))) return;
    syncCurrent();
    var d = state.docs.filter(function (x) { return x.id === id; })[0];
    if (d) snapshot([d]);
    var i = state.docs.findIndex(function (x) { return x.id === id; });
    state.docs.splice(i, 1);
    if (state.active === id) { state.active = null; switchTo(state.docs[Math.max(0, i - 1)].id); }
    else renderTabs();
    markDirty(); saveSession();
  }

  /* ---------------- Dictionnaire ---------------- */
  function dictDef(d) { return C.dictionaries.filter(function (x) { return x.id === d.dictId; })[0] || C.dictionaries[0]; }
  function renderDict(staticMode) {
    var d = activeDoc(), def = dictDef(d), view = staticMode ? document.createElement('div') : $('#dict-view');
    view.innerHTML = '';
    if (!staticMode) {
      var head = document.createElement('div'); head.className = 'dict-head';
      head.innerHTML =
        '<h2></h2>' +
        '<select class="d-kind"></select>' +
        '<label style="font-size:12px;color:#374151">' + t('sortBy') + '</label>' +
        '<select class="d-col"><option value="s"></option><option value="o"></option></select>' +
        '<select class="d-dir"><option value="asc"></option><option value="desc"></option></select>' +
        '<button class="dbtn primary d-sort"></button>';
      head.querySelector('h2').textContent = d.title;
      var kind = head.querySelector('.d-kind');
      C.dictionaries.forEach(function (x) {
        var o = document.createElement('option'); o.value = x.id; o.textContent = x.label[lang]; kind.appendChild(o);
      });
      kind.value = d.dictId;
      kind.onchange = function () { d.dictId = kind.value; markDirty(); renderDict(); };
      var col = head.querySelector('.d-col');
      col.options[0].textContent = t('colScript'); col.options[1].textContent = def.other[lang];
      col.value = d.sortCol;
      var dir = head.querySelector('.d-dir');
      dir.options[0].textContent = t('asc'); dir.options[1].textContent = t('desc');
      dir.value = d.sortDir;
      var sb = head.querySelector('.d-sort'); sb.textContent = t('sort');
      sb.onclick = function () { d.sortCol = col.value; d.sortDir = dir.value; sortDict(d); markDirty(); renderDict(); };
      view.appendChild(head);
    } else {
      var h = document.createElement('div'); h.className = 'export-title'; h.textContent = d.title; view.appendChild(h);
    }
    var table = document.createElement('div'); table.className = 'dict-table';
    var hdr = document.createElement('div'); hdr.className = 'drow hdr';
    hdr.innerHTML = '<div>#</div><div></div><div></div><div></div>';
    hdr.children[1].textContent = C.scriptName; hdr.children[2].textContent = def.other[lang];
    table.appendChild(hdr);
    var rows = staticMode ? d.rows.filter(function (r) { return r.s.trim() || r.o.trim(); }) : d.rows;
    rows.forEach(function (row, i) {
      var r = document.createElement('div'); r.className = 'drow';
      r.innerHTML = '<div class="num"></div><div class="cell script-cell"></div><div class="cell"></div><div class="num"><button class="del" aria-label="x">×</button></div>';
      r.children[0].textContent = i + 1;
      var cs = r.children[1], co = r.children[2];
      co.classList.add(def.otherDir === 'rtl' ? 'other-rtl' : 'other-ltr');
      cs.textContent = row.s; co.textContent = row.o;
      if (!staticMode) {
        [cs, co].forEach(function (cell, k) {
          setEditable(cell, true);
          cell.addEventListener('input', function () { if (k === 0) row.s = cell.textContent; else row.o = cell.textContent; markDirty(); });
          cell.addEventListener('focus', function () { lastTarget = cell; });
          cell.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); if (k === 0) co.focus(); else addRowAfter(i); }
          });
        });
        r.querySelector('.del').onclick = function () { d.rows.splice(i, 1); if (!d.rows.length) d.rows.push({ s: '', o: '' }); markDirty(); renderDict(); };
      } else { r.querySelector('.del').remove(); }
      table.appendChild(r);
    });
    if (!rows.length) { var em = document.createElement('div'); em.className = 'dict-empty'; em.textContent = t('emptyDict'); table.appendChild(em); }
    view.appendChild(table);
    if (!staticMode) {
      var add = document.createElement('button'); add.className = 'dbtn dict-add'; add.textContent = t('addRow');
      add.style.alignSelf = 'flex-start';
      add.onclick = function () { addRowAfter(d.rows.length - 1); };
      view.appendChild(add);
    }
    return view;
  }
  function setEditable(cell, on) {
    if (!on) { cell.removeAttribute('contenteditable'); return; }
    cell.setAttribute('contenteditable', 'plaintext-only');
    if (cell.contentEditable !== 'plaintext-only') cell.setAttribute('contenteditable', 'true');
    if (document.body.classList.contains('kbd-open') && cell.classList.contains('script-cell')) cell.setAttribute('inputmode', 'none');
  }
  function addRowAfter(i) {
    var d = activeDoc();
    d.rows.splice(i + 1, 0, { s: '', o: '' }); markDirty(); renderDict();
    var cells = $$('#dict-view .drow:not(.hdr) .script-cell');
    if (cells[i + 1]) cells[i + 1].focus();
  }
  // Les deux colonnes sont triées ensemble : chaque mot garde son sens
  function sortDict(d) {
    var dir = d.sortDir === 'desc' ? -1 : 1;
    var lc = dictDef(d).id === 'nko' ? 'nqo' : (dictDef(d).id === 'en' ? 'en' : 'fr');
    d.rows.sort(function (a, b) {
      var va = d.sortCol === 's' ? a.s.trim() : a.o.trim();
      var vb = d.sortCol === 's' ? b.s.trim() : b.o.trim();
      if (!va && !vb) return 0; if (!va) return 1; if (!vb) return -1;
      var c = d.sortCol === 's' ? scriptCompare(va, vb) : va.localeCompare(vb, lc, { sensitivity: 'base', numeric: true });
      return c * dir;
    });
  }

  /* ---------------- Clavier de l'écriture ---------------- */
  var kpage = 'letters', lastInsert = null;
  function setKeyboard(open) {
    document.body.classList.toggle('kbd-open', open);
    $('#tb-kbd').classList.toggle('on', open);
    if (open) quill.root.setAttribute('inputmode', 'none'); else quill.root.removeAttribute('inputmode');
    $$('#dict-view .script-cell, #editor input.img-cap').forEach(function (c) { if (open) c.setAttribute('inputmode', 'none'); else c.removeAttribute('inputmode'); });
    if (open) renderKeys();
  }
  $('#k-close').addEventListener('pointerdown', function (e) { e.preventDefault(); setKeyboard(false); });
  $$('.kbd-tabs [data-kpage]').forEach(function (b) {
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); kpage = b.getAttribute('data-kpage');
      $$('.kbd-tabs [data-kpage]').forEach(function (x) { x.classList.toggle('on', x === b); });
      renderKeys();
    });
  });
  function key(label, cls, action) {
    var b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1;
    b.className = 'key' + (cls ? ' ' + cls : '');
    if (label.svg) b.innerHTML = svg(label.svg); else b.textContent = label;
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); action(); });
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    return b;
  }
  function renderKeys() {
    var box = $('#keys'); box.innerHTML = '';
    if (kpage === 'letters') {
      C.vowels.forEach(function (v) { box.appendChild(key(String.fromCodePoint(v.code), 'vowel', function () { typeLetter(v); })); });
      C.consonants.forEach(function (c) { box.appendChild(key(String.fromCodePoint(c.code), '', function () { typeLetter(c); })); });
      var used = C.vowels.length + C.consonants.length, rest = (10 - used % 10) % 10;
      var extra = ['!', ':', '-', '«', '»', '(', ')'];
      for (var i = 0; i < rest; i++) (function (ch) { box.appendChild(key(ch, 'fn', function () { typeText(ch); })); })(extra[i] || ' ');
    } else {
      C.digits.slice(1).concat([C.digits[0]]).forEach(function (d) {
        box.appendChild(key(String.fromCodePoint(d), '', function () { typeText(String.fromCodePoint(d)); }));
      });
      ['+', '-', '×', '÷', '=', '%', '/', '(', ')', '"'].forEach(function (ch) { box.appendChild(key(ch, 'fn', function () { typeText(ch); })); });
    }
    // Dernière rangée commune
    box.appendChild(key(String.fromCodePoint(C.punctuation[0][0]), '', function () { typeText(String.fromCodePoint(C.punctuation[0][0])); }));
    box.appendChild(key(String.fromCodePoint(C.punctuation[1][0]), '', function () { typeText(String.fromCodePoint(C.punctuation[1][0])); }));
    box.appendChild(key('.', 'fn', function () { typeText('.'); }));
    box.appendChild(key('', 'fn space', function () { typeText(' '); }));
    box.appendChild(key('?', 'fn', function () { typeText('?'); }));
    box.appendChild(key({ svg: 'enter' }, 'fn', function () { typeText('\n'); }));
    box.appendChild(key({ svg: 'backspace' }, 'fn', backspace));
  }
  function typeLetter(letter) {
    var ch = String.fromCodePoint(letter.code);
    if (typeText(ch)) { lastInsert = letter; showVariants(letter); }
  }
  function typeText(s) {
    if (lastTarget === 'editor') {
      var d = activeDoc(); if (!d || d.type !== 'text') { toast(t('kbdTarget')); return false; }
      var r = quill.getSelection() || lastRange;
      if (r.length) quill.deleteText(r.index, r.length, 'user');
      quill.insertText(r.index, s, 'user');
      lastRange = { index: r.index + s.length, length: 0 };
      quill.setSelection(lastRange.index, 0, 'silent');
      if (s === '\n') { clearVariants(); }
      return true;
    }
    if (lastTarget && lastTarget.isConnected) {
      if (s === '\n') { lastTarget.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return false; }
      lastTarget.focus();
      if (!document.execCommand('insertText', false, s)) { lastTarget.textContent += s; lastTarget.dispatchEvent(new Event('input')); }
      return true;
    }
    toast(t('kbdTarget')); return false;
  }
  function backspace() {
    clearVariants();
    if (lastTarget === 'editor') {
      var r = quill.getSelection() || lastRange;
      if (r.length) { quill.deleteText(r.index, r.length, 'user'); lastRange = { index: r.index, length: 0 }; }
      else if (r.index > 0) {
        // supprime un caractère complet (les points de code du plan 16 font 2 unités)
        var prev = quill.getText(Math.max(0, r.index - 2), 2), n = 1;
        if (prev.length === 2 && /[\uDC00-\uDFFF]/.test(prev[1]) && /[\uD800-\uDBFF]/.test(prev[0])) n = 2;
        quill.deleteText(r.index - n, n, 'user'); lastRange = { index: r.index - n, length: 0 };
      }
      quill.setSelection(lastRange.index, 0, 'silent');
      return;
    }
    if (lastTarget && lastTarget.isConnected) { lastTarget.focus(); document.execCommand('delete'); }
  }
  function showVariants(letter) {
    var box = $('#variants'); box.innerHTML = '';
    if (!letter.variants.length) return;
    letter.variants.forEach(function (v) {
      var b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1;
      b.textContent = String.fromCodePoint(v[0]);
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        replacePrevious(String.fromCodePoint(letter.code), String.fromCodePoint(v[0]));
        clearVariants();
      });
      box.appendChild(b);
    });
  }
  function clearVariants() { $('#variants').innerHTML = ''; lastInsert = null; }
  function replacePrevious(base, repl) {
    if (lastTarget === 'editor') {
      var r = quill.getSelection() || lastRange;
      if (r.index > 0 && quill.getText(r.index - base.length, base.length) === base) {
        var fmt = quill.getFormat(r.index - base.length, base.length);
        quill.deleteText(r.index - base.length, base.length, 'user');
        quill.insertText(r.index - base.length, repl, fmt, 'user');
        lastRange = { index: r.index - base.length + repl.length, length: 0 };
        quill.setSelection(lastRange.index, 0, 'silent');
      } else typeText(repl);
      return;
    }
    if (lastTarget && lastTarget.isConnected) {
      lastTarget.focus(); document.execCommand('delete'); document.execCommand('insertText', false, repl);
    }
  }

  /* ---------------- Fenêtres ---------------- */
  function openSheet(title, body) {
    var sh = $('#sheet'); sh.innerHTML = '';
    var h = document.createElement('h3'); h.textContent = title;
    var x = document.createElement('button'); x.className = 'close'; x.innerHTML = '×'; x.onclick = closeSheet; h.appendChild(x);
    sh.appendChild(h); sh.appendChild(body);
    $('#modal').classList.add('show');
  }
  function closeSheet() { $('#modal').classList.remove('show'); }
  $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') closeSheet(); });
  function menuList(items) {
    var box = document.createElement('div'); box.className = 'menu-list';
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.innerHTML = svg(it.icon) + '<span><b></b><small></small></span>';
      b.querySelector('b').textContent = it.label; b.querySelector('small').textContent = it.sub || '';
      b.onclick = function () { closeSheet(); it.run(); };
      box.appendChild(b);
    });
    return box;
  }
  function authorField() {
    var box = document.createElement('div'); box.className = 'field author-field';
    box.innerHTML = '<label></label><div class="author-row"><input type="text" maxlength="50" autocomplete="name"><span class="count"></span></div><small></small>';
    box.querySelector('label').textContent = t('authorLabel');
    box.querySelector('small').textContent = t('authorHelp');
    var inp = box.querySelector('input'), cnt = box.querySelector('.count');
    inp.value = author; inp.placeholder = t('authorPlaceholder');
    var upd = function () { cnt.textContent = inp.value.length + '/50'; };
    upd();
    inp.addEventListener('input', function () { setAuthor(inp.value); upd(); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
    return box;
  }
  function openFileMenu() {
    syncCurrent();
    var body = document.createElement('div');
    body.appendChild(authorField());
    body.appendChild(menuList([
      { icon: 'doc', label: t('newText'), sub: t('newTextSub'), run: function () { addDoc(makeText(), true); } },
      { icon: 'dict', label: t('newDict'), sub: t('newDictSub'), run: openDictChoice },
      { icon: 'open', label: t('open'), sub: t('openSub'), run: function () { $('#file-open').click(); } },
      { icon: 'save', label: t('save'), sub: t('saveSub'), run: saveFile },
      { icon: 'pdf', label: t('exportPdf'), sub: t('exportPdfSub'), run: exportPdf },
      { icon: 'image', label: t('exportImage'), sub: t('exportImageSub'), run: exportImage },
      { icon: 'txt', label: t('exportTxt'), sub: t('exportTxtSub'), run: exportTxt },
      { icon: 'clock', label: t('autosaves'), sub: t('autosavesSub'), run: openAutosaves },
      { icon: 'edit', label: t('rename'), sub: activeDoc() ? activeDoc().title : '', run: openRename },
      { icon: 'shield', label: t('privacy'), sub: t('privacySub'), run: openPrivacy }
    ]));
    openSheet(t('file'), body);
  }
  function openNewMenu() {
    openSheet(t('newText'), menuList([
      { icon: 'doc', label: t('newText'), sub: t('newTextSub'), run: function () { addDoc(makeText(), true); } },
      { icon: 'dict', label: t('newDict'), sub: t('newDictSub'), run: openDictChoice }
    ]));
  }
  function openDictChoice() {
    openSheet(t('chooseDict'), menuList(C.dictionaries.map(function (x) {
      return { icon: 'dict', label: x.label[lang], run: function () { addDoc(makeDict(x.id)); } };
    })));
  }
  function openRename() {
    var d = activeDoc(); if (!d) return;
    var box = document.createElement('div');
    box.innerHTML = '<div class="field"><label></label><input type="text" maxlength="80"></div><div class="row-btns"><button class="hbtn c"></button><button class="hbtn primary o"></button></div>';
    box.querySelector('label').textContent = t('title');
    var inp = box.querySelector('input'); inp.value = d.title;
    box.querySelector('.c').textContent = t('cancel'); box.querySelector('.c').onclick = closeSheet;
    box.querySelector('.o').textContent = t('ok');
    var go = function () { var v = inp.value.trim(); if (v) { d.title = v; markDirty(); renderTabs(); if (d.type === 'dict') renderDict(); } closeSheet(); };
    box.querySelector('.o').onclick = go;
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    openSheet(t('rename'), box);
    setTimeout(function () { inp.focus(); inp.select(); }, 60);
  }
  function openPrivacy() {
    var box = document.createElement('div'); box.className = 'privacy';
    var fr = lang === 'fr';
    box.innerHTML =
      '<p>' + (fr ? "Aucun compte, aucun serveur, aucun traceur, aucune publicité. Vos documents restent uniquement sur cet appareil : ils ne sont envoyés nulle part." :
        "No account, no server, no tracker, no advertising. Your documents stay on this device only: they are never sent anywhere.") + '</p>' +
      '<p>' + (fr ? "Sauvegarde automatique : toutes les 60 secondes, dans la mémoire locale de cet appareil (navigateur ou application). Effacer les données de l'application efface aussi ces sauvegardes." :
        "Automatic backup: every 60 seconds, in this device's local storage (browser or app). Clearing the app data also clears these backups.") + '</p>' +
      '<p>' + (fr ? "Logiciel libre et open source, sous licence GNU GPL v3.0 ou ultérieure. Code source : " : "Free and open-source software, under the GNU GPL v3.0 or later. Source code: ") + '<a class="ext" href="' + C.sourceCode + '">' + C.sourceCode + '</a></p>' +
      '<p>' + (fr ? "Police " + C.scriptName + " : licence SIL Open Font License 1.1. Moteur d'édition : Quill (licence BSD-3-Clause). Export image : html-to-image (licence MIT). Le nom « " + C.scriptName + " », les logos et l'identité visuelle ne sont pas couverts par la GPL." :
        C.scriptName + " font: SIL Open Font License 1.1. Editing engine: Quill (BSD-3-Clause licence). Image export: html-to-image (MIT licence). The " + C.scriptName + " name, logos and visual identity are not covered by the GPL.") + '</p>' +
      '<p>' + (fr ? "Développé par MAIGUS : " : "Developed by MAIGUS: ") + '<a class="ext" href="mailto:' + C.devContact + '">' + C.devContact + '</a> - <a class="ext" href="' + C.site + '">' + C.site + '</a></p>' +
      '<p style="color:#9FB0C8">' + (C.displayName || C.appName) + ' ' + C.version + ' - ' + t('by') + '</p>';
    wireExternalLinks(box);
    openSheet(t('privacyTitle'), box);
  }
  function wireExternalLinks(root) {
    $$('a', root).forEach(function (a) {
      a.target = '_blank'; a.rel = 'noopener';
      if (isAndroid) a.addEventListener('click', function (e) { e.preventDefault(); try { AndroidBridge.openExternal(a.href); } catch (x) {} });
    });
  }
  function openAutosaves() {
    DB.allSnaps().then(function (list) {
      list = (list || []).sort(function (a, b) { return b.time - a.time; });
      var box = document.createElement('div');
      if (!list.length) { box.innerHTML = '<p style="color:#9FB0C8"></p>'; box.firstChild.textContent = DB.ok ? t('autosaveEmpty') : t('storageOff'); }
      else {
        box.className = 'menu-list autosave-list';
        list.forEach(function (s) {
          var b = document.createElement('button');
          b.innerHTML = svg(s.doc.type === 'dict' ? 'dict' : 'doc') + '<span style="flex:1"><b></b><small></small></span>';
          b.querySelector('b').textContent = s.doc.title;
          b.querySelector('small').textContent = s.name;
          b.onclick = function () {
            closeSheet();
            var d = JSON.parse(JSON.stringify(s.doc)); d.id = uid();
            if (state.docs.some(function (x) { return x.title === d.title; })) d.title = d.title + ' (' + s.name.split('_').slice(-1)[0] + ')';
            addDoc(d);
          };
          box.appendChild(b);
        });
      }
      openSheet(t('autosaves'), box);
    });
  }

  /* ---------------- Infos+ ---------------- */
  function openHelp() {
    var qi = Quill.import('ui/icons');
    var fr = lang === 'fr';
    var items = [
      [fr ? 'Écrire' : 'Writing'],
      ['keyboard', null, t('keyboard'), fr ? "Ouvre le clavier " + C.scriptName + " en bas de l'écran. Les voyelles sont à droite, puis les consonnes. Touchez une lettre : ses variantes (double, nasalisée, ouverte, muette) apparaissent juste au-dessus ; touchez la bonne pour remplacer la lettre. L'onglet « Chiffres » donne les dix chiffres " + C.scriptName + "." : "Opens the " + C.scriptName + " keyboard at the bottom of the screen. Vowels are on the right, then consonants. Tap a letter: its variants (double, nasal, open, mute) appear just above; tap the right one to replace the letter. The \"Digits\" tab gives the ten " + C.scriptName + " digits."],
      [null, '<span class="script" style="font-size:20px">' + String.fromCodePoint(C.vowels[0].code) + '</span>', t('direction'), fr ? "Bascule la ligne où se trouve le curseur entre l'écriture " + C.scriptName + " (de droite à gauche, toutes les lettres dans le bon ordre, même quand la ligne se coupe) et le texte latin (de gauche à droite). Une ligne collée depuis le transcripteur passe toute seule en " + C.scriptName + "." : "Switches the line holding the cursor between " + C.scriptName + " script (right to left, every letter in the right order, even when the line wraps) and Latin text (left to right). A line pasted from the transcriber switches to " + C.scriptName + " by itself."],
      ['flip', null, fr ? "Retourner l'ordre" : "Reverse the order", fr ? "Le transcripteur propose deux copies. « Copier en ordre normal » se colle directement. « Copier pour WhatsApp / Word » donne un texte déjà retourné : l'éditeur le reconnaît grâce à la ponctuation et le remet tout seul dans le bon ordre. Si un texte sans ponctuation reste à l'envers, sélectionnez ses lignes et touchez ce bouton." : "The transcriber offers two copies. \"Copy in normal order\" pastes directly. \"Copy for WhatsApp / Word\" gives already reversed text: the editor recognises it through punctuation and puts it back in order by itself. If text without punctuation stays backwards, select its lines and tap this button."],
      ['undo', null, t('undo') + ' / ' + t('redo'), fr ? "Revient en arrière ou refait la dernière modification." : "Goes back or redoes the last change."],
      [fr ? 'Mettre en forme' : 'Formatting'],
      [null, '<b style="font-size:13px">Aa</b>', t('size'), fr ? "Change la taille du texte sélectionné, de 12 à 72. Les petites flèches bas et haut retirent ou ajoutent 1 à chaque appui (maintenir le doigt pour aller plus vite), le chiffre peut aussi être tapé directement, et le bouton « Auto » propose des tailles toutes prêtes (12, 16, 20... 72). C'est le bon outil pour mettre un titre en valeur en " + C.scriptName + "." : "Changes the size of the selected text, from 12 to 72. The small down and up arrows remove or add 1 at each tap (hold for faster), the number can also be typed directly, and the \"Auto\" button offers ready-made sizes (12, 16, 20... 72). It is the right tool to highlight a title in " + C.scriptName + "."],
      [null, qi.color, t('color'), fr ? "Change la couleur des lettres sélectionnées." : "Changes the colour of the selected letters."],
      [null, qi.background, t('highlight'), fr ? "Met un fond de couleur derrière le texte, comme un surligneur." : "Puts a coloured background behind the text, like a highlighter."],
      [null, qi.align[''], t('align'), fr ? "Aligne la ligne à droite, au centre, à gauche ou justifiée." : "Aligns the line right, centre, left or justified."],
      [null, qi.list.ordered, t('listNum') + ' / ' + t('listBullet'), fr ? "Crée une liste numérotée ou à puces." : "Creates a numbered or bulleted list."],
      [null, qi.image, t('image'), fr ? "Ajoute une photo ou une illustration depuis l'appareil. Touchez l'image pour la régler : les ronds orange de chaque côté l'agrandissent ou la réduisent, les trois boutons la placent à gauche, au centre ou à droite (une image reste toujours seule sur sa ligne, sans texte à côté ; plusieurs images peuvent se suivre côte à côte), la croix fléchée se maintient et se glisse pour déplacer l'image ailleurs dans le texte, la corbeille la supprime. Sous chaque image, un petit champ permet d'écrire sa description, en latin ou en " + C.scriptName + " (avec le clavier " + C.scriptName + ")." : "Adds a photo or illustration from the device. Tap the image to adjust it: the orange dots on each side enlarge or reduce it, the three buttons place it left, centre or right (an image always stays on its own line, without text beside it; several images can sit side by side), the arrow cross is held and dragged to move the image elsewhere in the text, the bin deletes it. Under each image, a small field lets you write its description, in Latin or " + C.scriptName + " (with the " + C.scriptName + " keyboard)."],
      [null, qi.bold, t('bold') + ' / ' + t('italic'), fr ? "Disponibles pour un usage artistique : ils déforment les lettres " + C.scriptName + ", préférez la taille pour mettre en valeur." : "Available for artistic use: they distort " + C.scriptName + " letters, prefer size for emphasis."],
      [null, '<b style="font-size:12px">N°</b>', t('verse'), fr ? "Insère le numéro de verset suivant en chiffres " + C.scriptName + " (1., 2., 3. ...). Le bouton à côté remet le compteur à 1, par exemple au début d'une nouvelle sourate." : "Inserts the next verse number in " + C.scriptName + " digits (1., 2., 3. ...). The button next to it resets the counter to 1, for example at the start of a new surah."],
      [fr ? 'Lire et partager' : 'Reading and sharing'],
      ['read', null, t('reading'), fr ? "Cache tous les outils et affiche le document en plein écran. Le bouton « Quitter la lecture » en haut à droite revient à l'édition." : "Hides every tool and shows the document full screen. The \"Exit reading\" button at the top right returns to editing."],
      ['pdf', null, t('exportPdf'), fr ? "Crée un PDF avec la police " + C.scriptName + " incluse : il s'affiche correctement sur n'importe quel téléphone ou ordinateur. Dans la fenêtre qui s'ouvre, choisissez « Enregistrer en PDF »." : "Creates a PDF with the " + C.scriptName + " font included: it displays correctly on any phone or computer. In the window that opens, choose \"Save as PDF\"."],
      ['image', null, t('exportImage'), fr ? "Crée une image PNG du document, pratique pour WhatsApp et les réseaux sociaux." : "Creates a PNG image of the document, handy for WhatsApp and social media."],
      [fr ? 'Documents' : 'Documents'],
      ['plus', null, fr ? 'Onglets' : 'Tabs', fr ? "Chaque document s'ouvre dans son propre onglet (par exemple un Coran, une Bible et un dictionnaire en même temps). Le « + » ouvre un nouvel onglet, la croix le ferme." : "Each document opens in its own tab (for example a Quran, a Bible and a dictionary at the same time). The \"+\" opens a new tab, the cross closes it."],
      ['save', null, t('save'), fr ? "Enregistre le document dans un fichier .ayneha sur l'appareil. « Ouvrir un document » permet de le reprendre plus tard, avec toute sa mise en forme." : "Saves the document as a .ayneha file on the device. \"Open a document\" lets you resume it later, with all its formatting."],
      ['clock', null, t('autosaves'), fr ? "Toutes les 60 secondes, l'outil garde une copie de vos documents sur l'appareil, nommée avec la date, le jour et l'heure à la seconde. Rien n'est envoyé sur Internet." : "Every 60 seconds, the tool keeps a copy of your documents on the device, named with the date, day and time to the second. Nothing is sent to the Internet."],
      ['dict', null, t('dictionary'), fr ? "Trois dictionnaires à deux colonnes : " + C.scriptName + "-Français, " + C.scriptName + "-Anglais et " + C.scriptName + "-N'ko. Le tri se fait par l'ordre alphabétique " + C.scriptName + " (voyelles puis consonnes) ou par l'ordre latin, croissant ou décroissant. Chaque mot reste toujours sur la même ligne que son sens." : "Three two-column dictionaries: " + C.scriptName + "-French, " + C.scriptName + "-English and " + C.scriptName + "-N'ko. Sorting uses the " + C.scriptName + " alphabetical order (vowels then consonants) or the Latin order, ascending or descending. Each word always stays on the same row as its meaning."],
      ['edit', null, t('authorLabel'), t('authorHelp') + (lang === 'fr' ? " Le champ se trouve tout en haut du menu « Fichier ». Le lien du site est toujours à droite." : " The field is at the very top of the \"File\" menu. The site link is always on the right.")],
      ['shield', null, t('privacy'), t('privacySub') + '.']
    ];
    var box = document.createElement('div');
    items.forEach(function (it) {
      if (it.length === 1) { var s = document.createElement('div'); s.className = 'help-section'; s.textContent = it[0]; box.appendChild(s); return; }
      var row = document.createElement('div'); row.className = 'help-item';
      row.innerHTML = '<div class="hicon"></div><div><b class="ht"></b><p class="hp"></p></div>';
      row.querySelector('.hicon').innerHTML = it[0] ? svg(it[0]) : it[1];
      var ic = row.querySelector('.hicon svg'); if (ic && !ic.getAttribute('viewBox')) ic.setAttribute('viewBox', '0 0 18 18');
      row.querySelector('.ht').textContent = it[2]; row.querySelector('.hp').textContent = it[3];
      box.appendChild(row);
    });
    openSheet(t('helpTitle'), box);
  }

  /* ---------------- Exports ---------------- */
  function stamp(d) {
    d = d || new Date();
    var p = function (n) { return String(n).padStart(2, '0'); };
    var days = lang === 'fr' ? ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'] : ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '_' + days[d.getDay()] + '_' + p(d.getHours()) + '-' + p(d.getMinutes()) + '-' + p(d.getSeconds());
  }
  function safeName(s) { return (s || 'document').replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, '_').slice(0, 60); }
  function buildExport(forPrint) {
    var d = activeDoc(); syncCurrent();
    var content = document.createElement('div');
    if (d.type === 'text') {
      var ed = document.createElement('div'); ed.className = 'ql-editor'; ed.innerHTML = quill.root.innerHTML;
      ed.removeAttribute('contenteditable'); ed.classList.remove('ql-blank');
      var live = $$('input.img-cap', quill.root);
      $$('input.img-cap', ed).forEach(function (inp, k) {
        var v = live[k] ? live[k].value : (inp.getAttribute('value') || '');
        if (!v.trim()) { inp.remove(); return; }
        var sp = document.createElement('span'); sp.className = 'img-cap-text' + (capHasScript(v) ? ' cap-rtl' : ''); sp.textContent = v;
        inp.replaceWith(sp);
      });
      var wrap = document.createElement('div'); wrap.className = 'ql-snow'; wrap.appendChild(ed);
      content.appendChild(wrap);
    } else {
      content.appendChild(renderDict(true));
    }
    var page = document.createElement('div'); page.className = 'export-page';
    if (forPrint) {
      // Tableau dont le pied se répète sur chaque page : il réserve la place du
      // bas de page, le texte s'arrête donc toujours au-dessus de la ligne.
      var table = document.createElement('table'); table.className = 'print-table';
      table.innerHTML = '<tbody><tr><td class="print-body"></td></tr></tbody><tfoot><tr><td><div class="print-foot-space"></div></td></tr></tfoot>';
      table.querySelector('.print-body').appendChild(content);
      page.appendChild(table);
      var pf = document.createElement('div'); pf.className = 'print-footer'; pf.appendChild(footerNode());
      page.appendChild(pf);
    } else {
      page.appendChild(content);
      var f = document.createElement('div'); f.className = 'export-footer'; f.appendChild(footerNode());
      page.appendChild(f);
    }
    return page;
  }
  function exportPdf() {
    var root = $('#print-root'); root.innerHTML = ''; root.appendChild(buildExport(true));
    var name = safeName(activeDoc().title) + '_' + stamp();
    var oldTitle = document.title; document.title = name;
    document.fonts.ready.then(function () {
      if (isAndroid) { try { AndroidBridge.printPdf(name); } catch (e) {} setTimeout(function () { document.title = oldTitle; }, 1500); return; }
      toast(t('printing'));
      setTimeout(function () { window.print(); document.title = oldTitle; }, 300);
    });
  }
  function fontEmbedCss() {
    return document.getElementById('font-face').textContent;
  }
  function exportImage() {
    toast(t('imageWorking'));
    var root = $('#image-root'); root.innerHTML = ''; root.appendChild(buildExport(false));
    document.fonts.ready.then(function () {
      return htmlToImage.toPng(root, { pixelRatio: 2, backgroundColor: '#ffffff', fontEmbedCSS: fontEmbedCss(), cacheBust: false,
        width: root.offsetWidth, height: root.offsetHeight, style: { position: 'static', left: '0', top: '0', margin: '0' } });
    }).then(function (url) {
      root.innerHTML = '';
      var name = safeName(activeDoc().title) + '_' + stamp() + '.png';
      deliver(name, 'image/png', url.split(',')[1]);
      toast(t('imageDone'));
    }).catch(function (e) { root.innerHTML = ''; toast('Image : ' + (e && e.message ? e.message : e)); });
  }
  function exportTxt() {
    var d = activeDoc(); syncCurrent();
    var txt = d.type === 'text' ? quill.getText() : d.rows.filter(function (r) { return r.s || r.o; }).map(function (r) { return r.s + '\t' + r.o; }).join('\n');
    deliver(safeName(d.title) + '_' + stamp() + '.txt', 'text/plain', b64(txt));
  }
  function b64(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function saveFile() {
    var d = activeDoc(); syncCurrent();
    var data = { app: C.appName, format: 1, version: C.version, saved: new Date().toISOString(), doc: d };
    deliver(safeName(d.title) + '_' + stamp() + '.ayneha', 'application/json', b64(JSON.stringify(data)));
    state.dirty = true; saveSession();
  }
  function deliver(name, mime, base64) {
    if (isAndroid) { try { AndroidBridge.saveFile(name, mime, base64); } catch (e) { toast(String(e)); } return; }
    var bin = atob(base64), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([arr], { type: mime }));
    var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 2000);
    if (mime === 'application/json') toast(t('saved') + ' : ' + name);
  }
  window.__onFileSaved = function (ok, name) { toast(ok ? t('saved') + ' : ' + name : '×'); };
  $('#file-open').addEventListener('change', function () {
    var f = this.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var data = JSON.parse(rd.result);
        if (!data || ['AYNEHA Editor', 'AYNEHA Web Editor', C.appName].indexOf(data.app) < 0 || !data.doc || !data.doc.type) throw new Error('bad');
        var d = data.doc; d.id = uid();
        addDoc(d); toast(t('opened'));
      } catch (e) { toast(t('badFile')); }
    };
    rd.readAsText(f);
    this.value = '';
  });

  /* ---------------- Mode lecture ---------------- */
  function enterReading() {
    hideImgBox();
    syncCurrent();
    document.body.classList.add('reading');
    quill.disable();
    $$('#dict-view .cell').forEach(function (c) { setEditable(c, false); });
    try { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); } catch (e) {}
    setTimeout(fitPage, 50);
  }
  function exitReading() {
    document.body.classList.remove('reading');
    quill.enable();
    if (activeDoc() && activeDoc().type === 'dict') renderDict();
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    setTimeout(fitPage, 50);
  }
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && document.body.classList.contains('reading') && !isAndroid) exitReading();
  });
  // Bouton retour Android : ferme d'abord ce qui est ouvert
  window.__onBack = function () {
    if ($('#modal').classList.contains('show')) { closeSheet(); return true; }
    if (document.body.classList.contains('reading')) { exitReading(); return true; }
    if (document.body.classList.contains('kbd-open')) { setKeyboard(false); return true; }
    saveSession(); return false;
  };

  /* ---------------- Sauvegarde automatique ---------------- */
  function saveSession() {
    syncCurrent();
    var s = { docs: state.docs, active: state.active, time: Date.now() };
    return DB.set('session', JSON.parse(JSON.stringify(s))).catch(function () {});
  }
  function snapshot(docs) {
    var now = new Date(), name = (C.displayName || C.appName).replace(/\s+/g, '-') + '_' + stamp(now);
    var jobs = docs.map(function (d) { return DB.addSnap({ name: name, time: now.getTime(), doc: JSON.parse(JSON.stringify(d)) }); });
    return Promise.all(jobs).then(pruneSnaps).catch(function () {});
  }
  function pruneSnaps() {
    return DB.allSnaps().then(function (list) {
      list = (list || []).sort(function (a, b) { return b.time - a.time; });
      return Promise.all(list.slice(60).map(function (s) { return DB.delSnap(s.id); }));
    });
  }
  var lastSnapUpdated = {};
  setInterval(function () {
    if (!state.dirty) return;
    syncCurrent();
    var changed = state.docs.filter(function (d) { return lastSnapUpdated[d.id] !== d.updated; });
    changed.forEach(function (d) { lastSnapUpdated[d.id] = d.updated; });
    state.dirty = false;
    saveSession();
    if (changed.length) snapshot(changed);
  }, 60000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) saveSession(); });
  window.addEventListener('pagehide', saveSession);
  window.__saveNow = function () { saveSession(); return true; };

  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ---------------- Démarrage ---------------- */
  applyI18n();
  fitPage();
  // Bulles d'aide aussi sur les boutons créés par Quill
  (function labelQuillButtons() {
    var map = { 'ql-bold': 'bold', 'ql-italic': 'italic', 'ql-image': 'image' };
    $$('#toolbar button').forEach(function (b) {
      Object.keys(map).forEach(function (c) { if (b.classList.contains(c)) b.setAttribute('data-i18n-title', map[c]); });
      if (b.classList.contains('ql-list')) b.setAttribute('data-i18n-title', b.value === 'ordered' ? 'listNum' : 'listBullet');
    });
    applyI18n();
  })();
  DB.open().then(function (ok) {
    if (!ok) toast(t('storageOff'));
    return DB.get('session').catch(function () { return null; });
  }).then(function (s) {
    if (s && s.docs && s.docs.length) {
      state.docs = s.docs;
      state.docs.forEach(function (d) { lastSnapUpdated[d.id] = d.updated; });
      var act = state.docs.some(function (d) { return d.id === s.active; }) ? s.active : state.docs[0].id;
      state.active = null; switchTo(act);
    } else {
      var d = makeText(); state.docs.push(d); state.active = null; switchTo(d.id);
    }
    state.dirty = false;
  });

  // Hors ligne (PWA) quand la page est servie par un site
  if (!isAndroid && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
