(function () {
  'use strict';

  var KEY = 'recipeapp.v1';
  var DBVER = 2;
  var HUB_URL = 'https://risto74.github.io/Family-Hub/';
  var DAYNAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var PH = ['#D6E2E7', '#DCE6DA', '#CFDAE3', '#E0E6D9', '#D3DFE0', '#DDE3EA', '#E3EAD9', '#D8E0E5'];
  var CATS = ['Breakfast', 'Lunch', 'Dinner', 'Appetizer', 'Side', 'Snack', 'Dessert', 'Baking', 'Drink'];
  var CUISINES = ['American', 'Italian', 'Mexican', 'Greek', 'Mediterranean', 'Chinese', 'Japanese', 'Korean', 'Thai', 'Vietnamese',
    'Indian', 'French', 'Spanish', 'Middle Eastern', 'Southern', 'Cajun'];

  /* ---------- data ---------- */

  function seed() {
    var out = {
      ver: DBVER,
      recipes: [
        { id: 's1', sample: true, title: 'Lemon herb baked salmon', servings: 4, prep: 10, cook: 25, cat: ['Dinner'], cuisine: '', tags: ['Under 30 min'],
          ingredients: [
            { q: 4, u: 'fillets', n: 'salmon, skin on' }, { q: 2, u: 'tbsp', n: 'olive oil' }, { q: 1, u: '', n: 'lemon, sliced' },
            { q: 3, u: 'cloves', n: 'garlic, minced' }, { q: 2, u: 'tbsp', n: 'fresh dill, chopped' }, { q: 1, u: 'lb', n: 'asparagus' }],
          steps: [
            { t: 'Heat the oven to 400°F and line a sheet pan.', s: 0 },
            { t: 'Rub the salmon with oil, garlic, and dill. Lay lemon slices on top.', s: 0 },
            { t: 'Add the asparagus to the pan and bake for 12 to 15 minutes.', s: 900 },
            { t: 'Rest for 3 minutes, then serve.', s: 180 }] },
        { id: 's2', sample: true, title: 'Chicken tortilla soup', servings: 6, prep: 15, cook: 30, cat: ['Dinner'], cuisine: 'Mexican', tags: ['Soups'],
          ingredients: [
            { q: 1.5, u: 'lb', n: 'chicken breast' }, { q: 1, u: '', n: 'onion, diced' }, { q: 3, u: 'cloves', n: 'garlic, minced' },
            { q: 1, u: 'can', n: 'diced tomatoes' }, { q: 4, u: 'cups', n: 'low-sodium chicken broth' }, { q: 1, u: 'tbsp', n: 'chili powder' }, { q: 1, u: 'tsp', n: 'cumin' }],
          steps: [
            { t: 'Soften the onion and garlic in a large pot over medium heat.', s: 300 },
            { t: 'Add the chicken, tomatoes, broth, chili powder, and cumin. Simmer until the chicken is cooked through.', s: 1200 },
            { t: 'Shred the chicken with two forks and stir it back into the pot.', s: 0 }] },
        { id: 's3', sample: true, title: 'Greek chicken bowls', servings: 4, prep: 10, cook: 20, cat: ['Dinner', 'Lunch'], cuisine: 'Greek', tags: ['Under 30 min'],
          ingredients: [
            { q: 1.5, u: 'lb', n: 'chicken thighs, boneless' }, { q: 2, u: 'tbsp', n: 'olive oil' }, { q: 1, u: 'tbsp', n: 'dried oregano' },
            { q: 1, u: '', n: 'cucumber, diced' }, { q: 1, u: 'cup', n: 'cherry tomatoes, halved' }, { q: 0.5, u: 'cup', n: 'plain Greek yogurt' }],
          steps: [
            { t: 'Toss the chicken with oil and oregano.', s: 0 },
            { t: 'Cook the chicken in a skillet over medium heat until browned and cooked through.', s: 720 },
            { t: 'Slice the chicken and serve over the cucumber and tomatoes with a spoonful of yogurt.', s: 0 }] },
        { id: 's4', sample: true, title: 'Shrimp and zucchini skillet', servings: 4, prep: 10, cook: 10, cat: ['Dinner'], cuisine: '', tags: ['Under 30 min'],
          ingredients: [
            { q: 1, u: 'lb', n: 'shrimp, peeled' }, { q: 2, u: '', n: 'zucchini, sliced' }, { q: 2, u: 'tbsp', n: 'olive oil' },
            { q: 2, u: 'cloves', n: 'garlic, minced' }, { q: 1, u: '', n: 'lemon, juiced' }],
          steps: [
            { t: 'Heat the oil in a large skillet over medium-high heat.', s: 0 },
            { t: 'Cook the zucchini until just tender.', s: 240 },
            { t: 'Add the garlic and shrimp and cook until the shrimp turn pink.', s: 180 },
            { t: 'Finish with the lemon juice.', s: 0 }] },
        { id: 's5', sample: true, title: 'Blueberry streusel muffins', servings: 12, prep: 20, cook: 22, cat: ['Breakfast', 'Baking'], cuisine: 'American', tags: ['Make ahead'],
          ingredients: [
            { h: 'Muffins' },
            { q: 2, u: 'cups', n: 'all-purpose flour' }, { q: 0.75, u: 'cup', n: 'granulated sugar' }, { q: 2.5, u: 'tsp', n: 'baking powder' },
            { q: 0.5, u: 'tsp', n: 'salt' }, { q: 1, u: 'cup', n: 'milk' }, { q: 0.33, u: 'cup', n: 'vegetable oil' }, { q: 1, u: '', n: 'large egg' },
            { q: 1, u: 'tsp', n: 'vanilla extract' }, { q: 1.5, u: 'cups', n: 'fresh blueberries' },
            { h: 'Streusel topping' },
            { q: 0.33, u: 'cup', n: 'granulated sugar' }, { q: 0.33, u: 'cup', n: 'all-purpose flour' }, { q: 3, u: 'tbsp', n: 'cold butter, cubed' },
            { q: 0.5, u: 'tsp', n: 'ground cinnamon' }],
          steps: [
            { h: 'Get ready' },
            { t: 'Move an oven rack to the center position and heat the oven to 400°F. Line a 12-cup muffin pan with paper liners, or grease each cup well with butter or oil. If your pan is dark metal, check the muffins a couple of minutes early because dark pans brown faster.' },
            { h: 'Make the streusel' },
            { t: 'In a small bowl, stir together the sugar, flour, and cinnamon. Add the cold butter and rub it in with your fingertips until the mixture looks like coarse crumbs with some pea-sized clumps. Put the bowl in the refrigerator while you make the batter so the butter stays cold.' },
            { h: 'Make the batter' },
            { t: 'In a large bowl, whisk the flour, sugar, baking powder, and salt. In a second bowl, whisk the milk, oil, egg, and vanilla until smooth.' },
            { t: 'Pour the wet ingredients into the dry ingredients and fold with a spatula just until no dry flour is visible. The batter should be thick and a little lumpy. Overmixing makes tough muffins, so stop as soon as it comes together.' },
            { t: 'Gently fold in the blueberries. Divide the batter evenly among the muffin cups, filling each almost to the top, then sprinkle the streusel over each one and press it in lightly.' },
            { h: 'Bake' },
            { t: 'Bake until the tops are golden and a toothpick pushed into the center comes out clean or with a few dry crumbs, about 18 to 22 minutes. Cool in the pan for 5 minutes, then move the muffins to a wire rack so the bottoms do not steam.' }] }
      ],
      plan: {},
      config: { cats: CATS.slice(), cuisines: CUISINES.slice() }
    };
    // Steps without a time set get their timers from the step text.
    out.recipes.forEach(function (r) {
      r.steps.forEach(function (s) {
        if (s.h == null && s.s == null) { s.ts = timerList(s.t); s.s = s.ts[0] || 0; }
      });
    });
    return out;
  }

  var db = load();

  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    if (!s || !s.recipes) { return seed(); }
    if (!s.plan) { s.plan = {}; }
    if (!s.config) { s.config = { cats: CATS.slice(), cuisines: CUISINES.slice() }; }
    if ((s.ver || 1) < DBVER) { migrate(s); }
    return s;
  }

  function fixTags(r) {
    if (!r.cat) {
      r.cat = [];
      var rest = [];
      (r.tags || []).forEach(function (t) {
        var idx = -1;
        for (var i = 0; i < CATS.length; i++) { if (CATS[i].toLowerCase() === String(t).toLowerCase()) { idx = i; } }
        if (idx >= 0) { r.cat.push(CATS[idx]); } else { rest.push(t); }
      });
      r.tags = rest;
    }
    if (!r.tags) { r.tags = []; }
    if (typeof r.cuisine !== 'string') { r.cuisine = ''; }
  }

  function migrate(s) {
    var fresh = seed().recipes.filter(function (r) { return r.sample; });
    var hadSamples = s.recipes.some(function (r) { return r.sample; });
    s.recipes = s.recipes.filter(function (r) { return !r.sample; });
    s.recipes.forEach(fixTags);
    if (hadSamples) { s.recipes = s.recipes.concat(fresh); }
    s.ver = DBVER;
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ }
  }

  function save() {
    persist();
    cloudChanged();
  }

  function byId(id) {
    for (var i = 0; i < db.recipes.length; i++) { if (db.recipes[i].id === id) { return db.recipes[i]; } }
    return null;
  }

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function dkey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  function ph(id) {
    var h = 0;
    for (var i = 0; i < id.length; i++) { h = (h * 31 + id.charCodeAt(i)) >>> 0; }
    return PH[h % PH.length];
  }

  function fmtQty(x) {
    if (x == null || x === '' || isNaN(x) || x <= 0) { return ''; }
    var w = Math.floor(x + 1e-9);
    var f = x - w;
    var fr = [[0, ''], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
    var best = fr[0];
    var d = 9;
    for (var i = 0; i < fr.length; i++) {
      var dd = Math.abs(f - fr[i][0]);
      if (dd < d) { d = dd; best = fr[i]; }
    }
    if (d < 0.04) {
      if (best[0] === 1) { w += 1; }
      var s = (w ? String(w) : '') + best[1];
      return s || '0';
    }
    return String(Math.round(x * 10) / 10);
  }

  function amount(ing, scale) {
    var q = ing.q != null ? fmtQty(ing.q * scale) : '';
    return (q + ' ' + (ing.u || '')).trim();
  }

  function timeText(r) {
    var t = (r.prep || 0) + (r.cook || 0);
    if (!t) { return ''; }
    if (t >= 60) { var h = Math.floor(t / 60); var m = t % 60; return h + ' hr' + (m ? ' ' + m + ' min' : ''); }
    return t + ' min';
  }

  function metaText(r) {
    var p = [];
    var t = timeText(r);
    if (t) { p.push(t); }
    p.push(r.servings + ' servings');
    return p.join(' · ');
  }

  function kindText(r) {
    return (r.cat || []).concat(r.cuisine ? [r.cuisine] : []).join(' · ');
  }

  /* ---------- text parsing (rule-based, runs in the page) ---------- */

  var UF = { '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };
  var UNITS = {};
  ('tsp tbsp teaspoon teaspoons tablespoon tablespoons cup cups c oz ounce ounces lb lbs pound pounds g gram grams kg ml l liter liters ' +
    'clove cloves can cans pinch dash slice slices fillet fillets bunch package packages pkg stick sticks head heads sprig sprigs piece pieces ' +
    'jar jars quart quarts pint pints bag bags bottle bottles container containers handful handfuls box boxes').split(' ').forEach(function (u) { UNITS[u] = 1; });

  var QRE = /^(\d+\s+\d+\/\d+|\d+\s*[¼½¾⅓⅔⅛]|\d+\/\d+|\d*\.\d+|\d+|[¼½¾⅓⅔⅛])(?:\s*(?:-|–|to)\s*(?:\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+))?\s*(.*)$/;

  function numFrom(tok) {
    tok = tok.trim();
    var m = tok.match(/^(\d+)\s*([¼½¾⅓⅔⅛])$/);
    if (m) { return +m[1] + UF[m[2]]; }
    if (UF[tok]) { return UF[tok]; }
    m = tok.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (m) { return +m[1] + m[2] / m[3]; }
    m = tok.match(/^(\d+)\/(\d+)$/);
    if (m) { return m[1] / m[2]; }
    var n = parseFloat(tok);
    return isNaN(n) ? null : n;
  }

  function parseQtyUnit(s) {
    s = (s || '').trim();
    var m = s.match(QRE);
    if (!m) { return { q: null, u: s }; }
    return { q: numFrom(m[1]), u: m[2].trim() };
  }

  function splitUnit(rest) {
    var dm = rest.match(/^([A-Za-z]+)\s*\/\s*(\d*\.?\d+\s*[A-Za-z]+)\s+(\S.*)$/);
    if (dm && UNITS[dm[1].toLowerCase()]) { return { u: dm[1], n: dm[3] + ' (' + dm[2].replace(/\s+/, '') + ')' }; }
    var m = rest.match(/^([A-Za-z]+\.?)\s+(.*)$/);
    if (m && UNITS[m[1].toLowerCase().replace('.', '')]) { return { u: m[1], n: m[2] }; }
    return { u: '', n: rest };
  }

  function parseIngredientLine(line) {
    line = line.trim().replace(/^[•●▪◦·‣∙]\s*/, '').replace(/^[-–*]\s+/, '').trim();
    var om = line.match(/^((?:option|choice)\s*\d+)\s*[:.\-\u2013]\s*(.+)$/i);
    if (om) {
      var inner = parseIngredientLine(om[2]);
      inner.n = inner.n + ' (' + om[1].charAt(0).toUpperCase() + om[1].slice(1).toLowerCase() + ')';
      return inner;
    }
    var pm = line.match(/^(?:an?\s+)?(pinch|dash|splash|handful|drizzle)\s+(?:of\s+)?(.+)$/i);
    if (pm) { return { q: 1, u: pm[1].toLowerCase(), n: pm[2], found: true }; }
    var m = line.match(QRE);
    if (m && numFrom(m[1]) != null && m[2]) {
      var su = splitUnit(m[2]);
      return { q: numFrom(m[1]), u: su.u, n: su.n.replace(/^of\s+/i, ''), found: true };
    }
    m = line.match(/^(.*?)\s*[-–:]\s*(\S.*)$/);
    if (m) {
      var p = parseQtyUnit(m[2]);
      if (p.q != null && m[1]) { return { q: p.q, u: p.u, n: m[1], found: true }; }
    }
    m = line.match(/^(.*?)\s+((?:\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+|[¼½¾⅓⅔⅛])\s*[A-Za-z]+\.?)$/);
    if (m) {
      var p2 = parseQtyUnit(m[2]);
      if (p2.q != null && UNITS[p2.u.toLowerCase().replace('.', '')]) { return { q: p2.q, u: p2.u, n: m[1], found: true }; }
    }
    return { q: null, u: '', n: line, found: false };
  }

  // Every time found in a step, in order. Ranges use the longer time. "1 hour 30 minutes" counts as one time.
  function timerList(t) {
    var text = t.replace(/(\d+)\s*(?:hours?|hrs?)\s*(?:and\s*)?(\d+)\s*(?:min(?:ute)?s?)/gi, function (m0, h, mm) { return (+h * 60 + +mm) + ' min'; });
    var re = /(\d+)(?:\s*(?:-|–|to)\s*(\d+))?\s*(min(?:ute)?s?|hours?|hrs?)\b/gi;
    var out = [];
    var m;
    while ((m = re.exec(text)) !== null) {
      var n = m[2] ? +m[2] : +m[1];
      var secs = /^h/i.test(m[3]) ? n * 3600 : n * 60;
      if (secs > 0 && out.indexOf(secs) < 0) { out.push(secs); }
    }
    return out;
  }

  function timerSecs(t) {
    var l = timerList(t);
    return l.length ? l[0] : 0;
  }

  // A short line that names a group, like "For the sauce:" or "TOPPING". Returns the heading text or null.
  function groupHead(l) {
    var t = (l || '').trim();
    if (!t || t.length > 50 || /\d/.test(t)) { return null; }
    if (/:$/.test(t)) { return t.replace(/:$/, '').trim(); }
    if (/^for the\s+\S/i.test(t) && !/[.,;!?]/.test(t)) { return t; }
    if (t === t.toUpperCase() && /[A-Z]{3}/.test(t)) { return t.charAt(0) + t.slice(1).toLowerCase(); }
    return null;
  }

  function looksIng(l) {
    return parseIngredientLine(l).found && l.length < 60 && !/[.!?]$/.test(l);
  }

  function isIngPara(p) {
    if (p.length === 1 && groupHead(p[0]) !== null) { return true; }
    var cnt = 0;
    p.forEach(function (l) {
      if (groupHead(l) !== null || looksIng(l) || (l.length < 40 && !/[.!?]$/.test(l))) { cnt++; }
    });
    return cnt / p.length >= 0.6;
  }

  function segMins(str) {
    var t = 0;
    var m;
    var re = /(\d+(?:\.\d+)?)\s*(hours?|hrs?|minutes?|mins?)/gi;
    while ((m = re.exec(str)) !== null) { t += /^h/i.test(m[2]) ? Math.round(+m[1] * 60) : Math.round(+m[1]); }
    return t;
  }

  var VERBS = {};
  ('add season blend cook let shred return simmer mix stir heat bake preheat combine place pour whisk chop slice serve cover remove transfer drain ' +
    'bring reduce toss set press fold grease line rest cool refrigerate brown sear saute sauté boil roast grill top spread melt dice mince peel rinse pat ' +
    'rub marinate spoon divide garnish finish assemble prepare make start turn use open sprinkle layer arrange beat cream knead shape cut fill wrap ' +
    'scoop pile pull flip squeeze fry mash steam strain puree process crush chill freeze thaw soak warm microwave prep gather drizzle crack unwrap dissolve coat insert push check').split(' ').forEach(function (v) { VERBS[v] = 1; });
  var SMALL = { the: 1, 'in': 1, a: 1, an: 1, of: 1, and: 1, to: 1, 'for': 1, on: 1, 'with': 1, '&': 1 };

  var STARTERS = { 'if': 1, then: 1, once: 1, when: 1, 'while': 1, after: 1, before: 1, 'in': 1, meanwhile: 1, finally: 1, next: 1 };

  function isStarter(tk) {
    var w = tk.toLowerCase();
    return !!(VERBS[w] || STARTERS[w] || (/ly$/.test(w) && w.length > 4));
  }

  // "Season the Meat Season pork..." -> heading "Season the Meat", step "Season pork...". Returns null when no run-in heading is found.
  function splitStepTitle(l) {
    var toks = l.split(/\s+/);
    if (toks.length < 4 || !/^[A-Z]/.test(toks[0])) { return null; }
    var best = -1;
    for (var i = 1; i < toks.length - 1 && i <= 12; i++) {
      var tk = toks[i];
      var okTitle = /^[A-Z&]/.test(tk) || SMALL[tk.toLowerCase()];
      if (!okTitle) { break; }
      if (/^[A-Z]/.test(tk) && isStarter(tk) && /^[a-z]/.test(toks[i + 1])) {
        var pre = toks.slice(0, i);
        if (!/[.:;,!?]$/.test(pre[pre.length - 1])) { best = i; }
      }
    }
    if (best < 1) { return null; }
    return { h: toks.slice(0, best).join(' '), t: toks.slice(best).join(' ') };
  }

  function sentences(t) {
    return t.replace(/([.!?])\s+(?=[A-Z])/g, '$1\n').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function isHeading(l) {
    var t = l.replace(/:$/, '').trim();
    if (t.length > 45) { return null; }
    if (/^(?:the\s+)?ingredients?(?:\s+list)?$/i.test(t)) { return 'i'; }
    if (/^(?:step[\s-]by[\s-]step\s+)?(?:cooking\s+)?(?:directions?|instructions?|steps?|method|preparation)$/i.test(t)) { return 's'; }
    return null;
  }

  // Text pasted with its line breaks stripped, like "...slicedA few fine slivers...1/2 cup water1.5 tbsp...". Put the breaks back.
  function needsRepair(text) {
    var nb = text.split('\n').filter(function (l) { return l.trim(); }).length;
    return nb <= 4 && text.length > 250;
  }

  function repairGlued(t) {
    t = t.replace(/\r/g, '');
    t = t.replace(/([a-z)])(?=[A-Z])/g, '$1\n');
    t = t.replace(/([a-z):])(?=\d)/g, '$1\n');
    t = t.replace(/(:)(?=[A-Z])/g, '$1\n');
    t = t.replace(/\s+(Step\s*\d+\s*:)/gi, '\n$1');
    t = t.replace(/\s+((?:Step-by-Step\s+)?(?:Cooking\s+)?(?:Ingredients|Instructions|Directions))(?=\s*\n|\s+Step)/g, '\n$1');
    return t;
  }

  // A short plain line in the ingredient list followed by an ingredient with an amount, like "Blender Sauce".
  function implicitHead(l, next) {
    if (!next || !parseIngredientLine(next).found) { return false; }
    var t = l.trim();
    if (!t || t.length > 40 || !/^[A-Z]/.test(t)) { return false; }
    if (t.split(/\s+/).length > 4 || /[,.;!?\d()]/.test(t)) { return false; }
    if (/\b(to taste|optional|pinch|dash|as needed|for serving|for garnish)\b/i.test(t)) { return false; }
    if (/^(salt|pepper|water|oil|ice|sugar|butter|flour)\b/i.test(t)) { return false; }
    return true;
  }

  function parseText(text) {
    var glued = false;
    if (needsRepair(text)) { text = repairGlued(text); glued = true; }
    var lines = text.replace(/\r/g, '').split('\n').map(function (l) { return l.trim().replace(/^[•●▪◦·‣∙]\s*/, '').replace(/^[*]\s+/, '').replace(/^[-–]\s+/, ''); });
    var out = { title: '', servings: 4, minutes: 0, ing: [], steps: [] };
    var sm = text.match(/(?:serves|servings?|yields?|makes)\s*:?\s*(\d+)/i);
    if (!sm) { sm = text.match(/\(\s*(\d+)\s*servings?\s*\)/i) || text.match(/(\d+)\s*servings?\b/i); }
    if (sm) { out.servings = +sm[1]; }
    var tot = 0;
    var sumT = 0;
    var mre = /\b(prep|cook|total)(?:\s*time)?\s*:\s*([^\n]*?)(?=\s+(?:prep|cook|total|servings?|serves|yields?|makes)\b|\n|$)/gi;
    var mm;
    while ((mm = mre.exec(text)) !== null) {
      var mins = segMins(mm[2]);
      if (mm[1].toLowerCase() === 'total') { tot += mins; } else { sumT += mins; }
    }
    out.minutes = tot || sumT;
    var i = 0;
    while (i < lines.length && !lines[i]) { i++; }
    if (i < lines.length) { out.title = lines[i].replace(/^#+\s*/, ''); i++; }
    var rest = lines.slice(i).filter(function (l) {
      return !/^(serves|servings?|yields?|makes)\s*:?\s*\d+/i.test(l) && !/^(prep|cook|total)(\s*time)?\s*:/i.test(l);
    });
    var ing = [];
    var stp = [];
    var hasHead = rest.some(function (l) { return isHeading(l) !== null; });
    if (hasHead) {
      var mode = null;
      rest.forEach(function (l) {
        if (!l) { return; }
        var hd = isHeading(l);
        if (hd) { mode = hd; return; }
        (mode === 's' ? stp : ing).push(l);
      });
    } else {
      var paras = [];
      var cur2 = [];
      rest.forEach(function (l) {
        if (l) { cur2.push(l); } else if (cur2.length) { paras.push(cur2); cur2 = []; }
      });
      if (cur2.length) { paras.push(cur2); }
      if (paras.length === 1) {
        paras[0].forEach(function (l) { (looksIng(l) || groupHead(l) !== null ? ing : stp).push(l); });
      } else {
        var inSteps = false;
        paras.forEach(function (p) {
          if (!inSteps && isIngPara(p)) { ing = ing.concat(p); } else { inSteps = true; stp = stp.concat(p); }
        });
      }
    }
    out.ing = [];
    ing.forEach(function (l, idx) {
      var pl = parseIngredientLine(l);
      var h = groupHead(l);
      if (!pl.found && h !== null) { out.ing.push({ h: h }); }
      else if (!pl.found && implicitHead(l, ing[idx + 1])) { out.ing.push({ h: l.replace(/:$/, '').trim() }); }
      else if (pl.n) { out.ing.push(pl); }
    });
    var clean = stp.filter(function (l) { return !/^(step\s*)?\d+[.):]?$/i.test(l); }).map(function (l) { return l.replace(/^\d+[.)]\s+/, ''); }).filter(Boolean);
    var splits = clean.map(splitStepTitle);
    var useSplit = splits.filter(Boolean).length >= 2;
    out.steps = [];
    clean.forEach(function (l, i) {
      var sp = l.match(/^step\s*\d+\s*[:.\-\u2013]\s*(.*)$/i);
      if (sp) {
        var rest2 = sp[1].trim();
        if (!rest2) { return; }
        if (rest2.length <= 70 && !/[.!?]$/.test(rest2)) { out.steps.push('# ' + rest2); return; }
        if (glued) {
          var st = splitStepTitle(rest2);
          if (st) { out.steps.push('# ' + st.h); sentences(st.t).forEach(function (x) { out.steps.push(x); }); return; }
          sentences(rest2).forEach(function (x) { out.steps.push(x); });
          return;
        }
        l = rest2;
      }
      var h = groupHead(l);
      if (h !== null) { out.steps.push('# ' + h); return; }
      if (useSplit && splits[i]) { out.steps.push('# ' + splits[i].h); out.steps.push(splits[i].t); return; }
      out.steps.push(l);
    });
    out.title = out.title.replace(/\s*\(\s*\d+\s*servings?\s*\)\s*$/i, '').replace(/\s+recipe$/i, '');
    if (out.title === out.title.toUpperCase() && /[A-Z]{3}/.test(out.title)) {
      out.title = out.title.toLowerCase().replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
    }
    return out;
  }

  /* ---------- ui state ---------- */

  var ui = {
    fCat: 'All', fCuisine: 'All', fTag: 'All', q: '', servings: {}, weekOffset: 0, step: 0, tpick: {}, timer: null, tick: null,
    nutri: { busy: false, id: null, msg: '', review: null, pick: null, gram: null, gmsg: '', q: '', smsg: '', sbusy: false }, draft: null, editId: null, importTab: 'text', importText: '', linkUrl: '', linkMsg: '', linkBusy: false, aiBusy: false, aiMsg: '', reaiBusy: false, reaiMsg: '', reaiUndo: null, modal: null, cookDone: {}, cookFor: null, cookSheet: false, confirmDel: null, confirmCfg: null, reorder: false, focusRow: null, lastPtr: ''
  };
  var wakeLock = null;

  function servingsOf(r) { return ui.servings[r.id] || r.servings; }

  function stepDurs(s) {
    if (s.ts && s.ts.length) { return s.ts; }
    return s.s ? [s.s] : [];
  }

  // Cooking mode steps: group headings become a label on the steps that follow.
  function cookSteps(r) {
    var out = [];
    var g = '';
    r.steps.forEach(function (s) {
      if (s.h != null) { g = s.h; } else { out.push({ t: s.t, ts: stepDurs(s), g: g }); }
    });
    return out;
  }

  /* ---------- icons ---------- */

  var CIC = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="22" height="22"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="22" height="22"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="20" height="20"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="22" height="22"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
  };
  var IC = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
    rules: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.500 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
    imp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
    hd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" width="18" height="18"><path d="M7 5v14M17 5v14M7 12h10"/></svg>',
    lst: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" width="18" height="18"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
    hub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="18" height="18"><path d="M9 5l7 7-7 7"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="18" height="18"><path d="M15 5l-7 7 7 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" width="18" height="18"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" width="18" height="18"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="18" height="18"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20"><path d="M8 5v14l11-7z"/></svg>'
  };

  /* ---------- views ---------- */

  function navItem(name, label, icon, active) {
    return '<a class="navitem' + (active === name ? ' on' : '') + '" href="#/' + (name === 'library' ? '' : name) + '">' + icon + label + '</a>';
  }

  function sourceLine(r) {
    if (!r.src || !/^https?:\/\//i.test(r.src)) { return ''; }
    var host = r.src.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0];
    return '<p class="meta" style="margin-top:4px;font-size:13px">Source: <a href="' + esc(r.src) + '" target="_blank" rel="noopener noreferrer">' + esc(host) + '</a></p>';
  }

  function creditLine(r) {
    var c = r && r.credit;
    if (!c || !/^https:\/\/pixabay\.com\//i.test(c.p || '')) { return ''; }
    return '<p class="meta" style="margin-top:4px;font-size:13px">Image by ' + esc(c.n || 'a photographer') + ' on <a href="' + esc(c.p) + '" target="_blank" rel="noopener noreferrer">Pixabay</a></p>';
  }

  function imgTag(r) {
    if (!r) { return ''; }
    var u = r.photo ? photoUrl(r) : r.img;
    return u ? '<img class="pimg" src="' + esc(u) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">' : '';
  }

  function shell(active, inner) {
    var hub = window.HubApp ? '<span class="grow"></span><a class="navitem" href="' + HUB_URL + '">' + IC.hub + 'Hub</a>' : '';
    return '<div class="shell"><nav class="nav" aria-label="Main">' +
      navItem('library', 'Recipes', IC.book, active) + navItem('plan', 'Plan', IC.cal, active) + navItem('import', 'Import', IC.imp, active) + navItem('profile', 'Rules', IC.rules, active) + navItem('settings', 'Settings', IC.gear, active) +
      hub + '</nav><main class="main">' + inner + '</main></div>' + modalHtml();
  }

  /* ---------- Type / Cuisine / Tags pickers (recipe page and edit page) ---------- */

  var SORT_KEY = 'recipeapp.sort';
  var SORTS = [['new', 'Newest added'], ['old', 'Oldest added'], ['az', 'Title A to Z'], ['za', 'Title Z to A']];
  var LIBV_KEY = 'recipeapp.libview';
  ui.fsheet = false;
  ui.libView = (function () {
    try { var v = localStorage.getItem(LIBV_KEY); if (v === 'list' || v === 'grid') { return v; } } catch (e) { /* ignore */ }
    return 'list';
  })();
  ui.pick = null;
  ui.sort = (function () {
    try { var v = localStorage.getItem(SORT_KEY); if (SORTS.some(function (x) { return x[0] === v; })) { return v; } } catch (e) { /* ignore */ }
    return 'new';
  })();

  function splitTags(str) {
    return String(str || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function pkInfo(t, id) {
    if (t === 'd') {
      var d = ui.draft;
      return d ? { cat: d.cat.slice(), cuisine: d.cuisine || '', tags: splitTags(d.tags) } : null;
    }
    var r = byId(id);
    return r ? { cat: (r.cat || []).slice(), cuisine: r.cuisine || '', tags: (r.tags || []).slice() } : null;
  }

  function pkApply(t, id, info) {
    if (info.cuisine && db.config.cuisines.map(function (c) { return c.toLowerCase(); }).indexOf(info.cuisine.toLowerCase()) < 0) { db.config.cuisines.push(info.cuisine); }
    if (t === 'd') {
      if (!ui.draft) { return; }
      ui.draft.cat = info.cat; ui.draft.cuisine = info.cuisine; ui.draft.tags = info.tags.join(', ');
      rerender(); return;
    }
    var r = byId(id);
    if (!r) { return; }
    r.cat = info.cat; r.cuisine = info.cuisine; r.tags = info.tags; r.sample = false;
    save(); rerender();
  }

  function pkLabel(k, info) {
    if (k === 'cat') {
      var n = info.cat.length;
      return n === 0 ? 'Type' : (n <= 2 ? info.cat.join(', ') : info.cat[0] + ' +' + (n - 1));
    }
    if (k === 'cui') { return info.cuisine || 'Cuisine'; }
    return info.tags.length ? 'Tags (' + info.tags.length + ')' : 'Tags';
  }

  function pkOpt(act, t, id, v, on, label, role) {
    return '<button type="button" class="pkopt' + (on ? ' on' : '') + '" role="' + role + '" aria-checked="' + (on ? 'true' : 'false') + '" data-act="' + act + '" data-t="' + t + '" data-id="' + esc(id) + '" data-v="' + esc(v) + '">' +
      '<span class="pkbox" aria-hidden="true">' + (on ? '✓' : '') + '</span>' + esc(label) + '</button>';
  }

  function pkPanel(t, id, k, info) {
    var h = '';
    var addBox = function (ph) {
      return '<div class="pkadd"><input id="pk-new" class="inp" type="text" placeholder="' + ph + '" aria-label="' + ph + '"><button type="button" class="btn" data-act="pk-new" data-t="' + t + '" data-id="' + esc(id) + '">Add</button></div>';
    };
    var done = '<div class="pkdone"><button type="button" class="btn" data-act="pk-close">Done</button></div>';
    if (k === 'cat') {
      var cats = db.config.cats.slice();
      info.cat.forEach(function (c) { if (cats.indexOf(c) < 0) { cats.push(c); } });
      h = '<div class="pklab">Type (pick any that fit)</div><div class="pkgrid">' + cats.map(function (c) { return pkOpt('pk-cat', t, id, c, info.cat.indexOf(c) >= 0, c, 'checkbox'); }).join('') + '</div>' + done;
    } else if (k === 'cui') {
      var cu = db.config.cuisines.slice();
      if (info.cuisine && cu.indexOf(info.cuisine) < 0) { cu.push(info.cuisine); }
      h = '<div class="pklab">Cuisine</div><div class="pkgrid">' + pkOpt('pk-cui', t, id, '', !info.cuisine, 'None', 'radio') +
        cu.map(function (c) { return pkOpt('pk-cui', t, id, c, info.cuisine === c, c, 'radio'); }).join('') + '</div>' + addBox('Other cuisine');
    } else {
      var tg = listValues('tags');
      info.tags.forEach(function (x) { if (tg.indexOf(x) < 0) { tg.push(x); } });
      tg.sort();
      h = '<div class="pklab">Tags (pick any)</div>' + (tg.length ? '<div class="pkgrid">' + tg.map(function (x) { return pkOpt('pk-tag', t, id, x, info.tags.indexOf(x) >= 0, x, 'checkbox'); }).join('') + '</div>' : '<p class="note">No tags yet. Add one below.</p>') +
        addBox('New tag') + done;
    }
    return '<div class="pkpanel">' + h + '</div>';
  }

  function pickRow(t, id) {
    var info = pkInfo(t, id);
    if (!info) { return ''; }
    var open = ui.pick && ui.pick.t === t && ui.pick.id === id ? ui.pick.k : '';
    var btn = function (k, on) {
      return '<button type="button" class="pkbtn' + (on ? ' set' : '') + (open === k ? ' open' : '') + '" aria-haspopup="true" aria-expanded="' + (open === k ? 'true' : 'false') + '" data-act="pk-open" data-t="' + t + '" data-id="' + esc(id) + '" data-k="' + k + '">' +
        esc(pkLabel(k, info)) + ' <span aria-hidden="true">▾</span></button>';
    };
    return '<div class="pickwrap"><div class="pickrow">' + btn('cat', info.cat.length) + btn('cui', !!info.cuisine) + btn('tags', info.tags.length) + '</div>' +
      (open ? pkPanel(t, id, open, info) : '') + '</div>';
  }

  function pkAct(act, el) {
    var t = el.getAttribute('data-t');
    var id = el.getAttribute('data-id') || '';
    var info = pkInfo(t, id);
    if (!info) { return; }
    var v = el.getAttribute('data-v');
    var flip = function (arr, x) { var i = arr.indexOf(x); if (i >= 0) { arr.splice(i, 1); } else { arr.push(x); } };
    if (act === 'pk-cat') { flip(info.cat, v); pkApply(t, id, info); return; }
    if (act === 'pk-tag') { flip(info.tags, v); pkApply(t, id, info); return; }
    if (act === 'pk-cui') { info.cuisine = v; ui.pick = null; pkApply(t, id, info); return; }
    if (act === 'pk-new') {
      var inp = document.getElementById('pk-new');
      var val = inp ? inp.value.trim() : '';
      if (!val || !ui.pick) { return; }
      if (ui.pick.k === 'cui') { info.cuisine = val; ui.pick = null; }
      else { splitTags(val).forEach(function (x) { if (info.tags.indexOf(x) < 0) { info.tags.push(x); } }); }
      pkApply(t, id, info);
    }
  }

  function sortedRecipes(list) {
    var idn = function (r) { var m = /^r(\d+)/.exec(String(r.id)); return m ? +m[1] : 0; };
    var dec = list.map(function (r, i) { return { r: r, i: i, n: idn(r) }; });
    var tcmp = function (a, b) { return a.r.title.localeCompare(b.r.title, undefined, { sensitivity: 'base', numeric: true }) || a.i - b.i; };
    dec.sort(function (a, b) {
      if (ui.sort === 'old') { return (a.n - b.n) || (b.i - a.i); }
      if (ui.sort === 'az') { return tcmp(a, b); }
      if (ui.sort === 'za') { return -tcmp(a, b) || a.i - b.i; }
      return (b.n - a.n) || (a.i - b.i);
    });
    return dec.map(function (x) { return x.r; });
  }

  function gridHtml() {
    var q = ui.q.trim().toLowerCase();
    var list = db.recipes.filter(function (r) {
      if (ui.fCat !== 'All' && (r.cat || []).indexOf(ui.fCat) < 0) { return false; }
      if (ui.fCuisine !== 'All' && r.cuisine !== ui.fCuisine) { return false; }
      if (ui.fTag !== 'All' && (r.tags || []).indexOf(ui.fTag) < 0) { return false; }
      if (!q) { return true; }
      if (r.title.toLowerCase().indexOf(q) >= 0) { return true; }
      if ((kindText(r) + ' ' + (r.tags || []).join(' ')).toLowerCase().indexOf(q) >= 0) { return true; }
      return r.ingredients.some(function (i) { return i.n && i.n.toLowerCase().indexOf(q) >= 0; });
    });
    if (!list.length) { return '<div class="empty">No recipes match.</div>'; }
    return sortedRecipes(list).map(function (r) {
      var kind = kindText(r);
      return '<a class="card" href="#/recipe/' + esc(r.id) + '"><div class="photo" aria-hidden="true" style="background:' + ph(r.id) + '">' +
        esc(r.title.charAt(0).toUpperCase()) + imgTag(r) + '</div><div class="body">' +
        (kind ? '<div class="kind">' + esc(kind) + '</div>' : '') +
        '<div class="t">' + esc(r.title) + '</div><div class="meta">' + esc(metaText(r)) + '</div>' + sugarChip(r) + fitChip(r) + '</div></a>';
    }).join('');
  }

  function usedList(base, getter, sortIt) {
    var counts = {};
    var order = [];
    db.recipes.forEach(function (r) {
      getter(r).forEach(function (v) { if (!counts[v]) { counts[v] = 0; order.push(v); } counts[v]++; });
    });
    var vals = base.filter(function (v) { return counts[v]; });
    order.forEach(function (v) { if (vals.indexOf(v) < 0) { vals.push(v); } });
    if (sortIt) { vals.sort(); }
    return { vals: vals, counts: counts };
  }

  function selBox(label, key, info, current) {
    if (!info.vals.length) { return ''; }
    return '<label class="fsel"><span>' + label + '</span><select data-filter="' + key + '"><option value="All">All</option>' +
      info.vals.map(function (v) {
        return '<option value="' + esc(v) + '"' + (v === current ? ' selected' : '') + '>' + esc(v) + ' (' + info.counts[v] + ')</option>';
      }).join('') + '</select></label>';
  }

  function chipSet(label, key, info, current) {
    if (!info.vals.length) { return ''; }
    var one = function (v, text, on) { return '<button type="button" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-act="fchip" data-k="' + key + '" data-v="' + esc(v) + '">' + esc(text) + '</button>'; };
    return '<div class="fgroup"><div class="flabel">' + label + '</div><div class="fchips">' + one('All', 'All', current === 'All') +
      info.vals.map(function (v) { return one(v, v + ' (' + info.counts[v] + ')', v === current); }).join('') + '</div></div>';
  }

  function sortChips() {
    return '<div class="fgroup"><div class="flabel">Sort</div><div class="fchips">' + SORTS.map(function (x) {
      return '<button type="button" class="chip' + (x[0] === ui.sort ? ' on' : '') + '" aria-pressed="' + (x[0] === ui.sort) + '" data-act="fchip" data-k="sort" data-v="' + x[0] + '">' + x[1] + '</button>';
    }).join('') + '</div></div>';
  }

  function libraryView() {
    var cats = usedList(db.config.cats, function (r) { return r.cat || []; }, false);
    var cuis = usedList(db.config.cuisines, function (r) { return r.cuisine ? [r.cuisine] : []; }, false);
    var tags = usedList([], function (r) { return r.tags || []; }, true);
    if (cats.vals.indexOf(ui.fCat) < 0) { ui.fCat = 'All'; }
    if (cuis.vals.indexOf(ui.fCuisine) < 0) { ui.fCuisine = 'All'; }
    if (tags.vals.indexOf(ui.fTag) < 0) { ui.fTag = 'All'; }
    var active = ui.fCat !== 'All' || ui.fCuisine !== 'All' || ui.fTag !== 'All';
    var hasSample = db.recipes.some(function (r) { return r.sample; });
    var nAct = (ui.fCat !== 'All' ? 1 : 0) + (ui.fCuisine !== 'All' ? 1 : 0) + (ui.fTag !== 'All' ? 1 : 0);
    var sv = function (p) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
    var vb = function (k, label, p) { return '<button type="button" class="vb' + (ui.libView === k ? ' on' : '') + '" data-act="lib-view" data-id="' + k + '" aria-label="' + label + '" aria-pressed="' + (ui.libView === k) + '">' + sv(p) + '</button>'; };
    var bar = '<div class="libbar phone-only"><button type="button" class="btn fbtn" data-act="fsheet">' + sv('<path d="M4 6h16M7 12h10M10 18h4"/>') + 'Filters' + (nAct ? '<span class="fcount">' + nAct + '</span>' : '') + '</button><span class="sp"></span><div class="vtog">' +
      vb('list', 'List view', '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>') + vb('grid', 'Grid view', '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>') + '</div></div>';
    return shell('library',
      '<div class="top libtop"><h1>Recipes</h1><span class="sp"></span>' +
      '<label for="q" style="position:absolute;left:-9999px">Search recipes</label>' +
      '<input id="q" class="search" type="search" placeholder="Search recipes or ingredients" value="' + esc(ui.q) + '">' +
      '<a class="btn primary" href="#/import">' + IC.plus + 'Add recipe</a></div>' + bar +
      (hasSample ? '<div class="notice">Some recipes here are samples so you can try the app. <button class="btn" data-act="rm-samples">Remove samples</button></div>' : '') +
      '<div class="fback' + (ui.fsheet ? ' open' : '') + '" data-act="fsheet-close"></div><div class="filters' + (ui.fsheet ? ' open' : '') + '"><div class="fhead"><b>Filters</b><button type="button" class="btn primary" data-act="fsheet-close">Done</button></div><div class="chipsets">' + chipSet('Type', 'fCat', cats, ui.fCat) + chipSet('Cuisine', 'fCuisine', cuis, ui.fCuisine) + chipSet('Tag', 'fTag', tags, ui.fTag) + sortChips() + '</div>' + selBox('Type', 'fCat', cats, ui.fCat) + selBox('Cuisine', 'fCuisine', cuis, ui.fCuisine) + selBox('Tag', 'fTag', tags, ui.fTag) +
      (active ? '<button class="btn" data-act="clear-filters">Clear</button>' : '') + '<span class="sp"></span><label class="fsel"><span>Sort</span><select data-sort="1" aria-label="Sort recipes">' + SORTS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === ui.sort ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label><a class="btn" href="#/settings">' + IC.gear + 'Edit lists</a></div>' +
      '<div class="grid v-' + ui.libView + '" id="grid">' + gridHtml() + '</div>');
  }

  /* ----- lists page (types, cuisines, tags) ----- */

  function listValues(kind) {
    if (kind !== 'tags') { return db.config[kind]; }
    var t = [];
    db.recipes.forEach(function (r) { (r.tags || []).forEach(function (x) { if (t.indexOf(x) < 0) { t.push(x); } }); });
    return t.sort();
  }

  function useCount(kind, v) {
    return db.recipes.filter(function (r) {
      if (kind === 'cats') { return (r.cat || []).indexOf(v) >= 0; }
      if (kind === 'cuisines') { return r.cuisine === v; }
      return (r.tags || []).indexOf(v) >= 0;
    }).length;
  }

  function listPanel(title, kind, note) {
    var vals = listValues(kind);
    var movable = kind !== 'tags';
    var rows = vals.map(function (v, i) {
      var n = useCount(kind, v);
      var key = kind + '|' + v;
      return '<div class="crow"><input class="inp" aria-label="Rename ' + esc(v) + '" data-cfg="' + kind + '" data-old="' + esc(v) + '" value="' + esc(v) + '">' +
        '<span class="cnt">' + n + (n === 1 ? ' recipe' : ' recipes') + '</span>' +
        (movable ? '<button class="rowx" data-act="cfg-up" data-kind="' + kind + '" data-n="' + i + '" aria-label="Move up"' + (i === 0 ? ' disabled' : '') + '>\u25B2</button>' +
          '<button class="rowx" data-act="cfg-down" data-kind="' + kind + '" data-n="' + i + '" aria-label="Move down"' + (i === vals.length - 1 ? ' disabled' : '') + '>\u25BC</button>' : '') +
        '<button class="btn' + (ui.confirmCfg === key ? ' danger' : '') + '" data-act="cfg-del" data-kind="' + kind + '" data-v="' + esc(v) + '">' +
        (ui.confirmCfg === key ? (n ? 'Remove from ' + n + '?' : 'Tap again') : 'Remove') + '</button></div>';
    }).join('');
    var add = kind === 'tags' ? '' : '<div class="crow"><input class="inp" id="add-' + kind + '" placeholder="Add a new one" aria-label="Add to ' + esc(title) + '">' +
      '<button class="btn primary" data-act="cfg-add" data-kind="' + kind + '">Add</button></div>';
    return '<section class="panel"><h2>' + esc(title) + '</h2><p class="note">' + note + '</p>' + (rows || '<p class="note">None yet.</p>') + add + '</section>';
  }

  /* ---------- theme (System / Light / Dark, saved on this phone) ---------- */
  var THEME_KEY = 'recipeapp.theme';
  function themeMode() {
    var t = 'system';
    try { t = localStorage.getItem(THEME_KEY) || 'system'; } catch (e) { t = 'system'; }
    return (t === 'light' || t === 'dark') ? t : 'system';
  }
  function applyTheme() {
    var t = themeMode();
    var dark = t === 'dark' || (t === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var m = document.querySelector('meta[name=theme-color]');
    if (m) { m.setAttribute('content', dark ? '#1B3640' : '#2F5560'); }
  }
  if (window.matchMedia) {
    var themeMq = window.matchMedia('(prefers-color-scheme: dark)');
    var themeChange = function () { if (themeMode() === 'system') { applyTheme(); } };
    if (themeMq.addEventListener) { themeMq.addEventListener('change', themeChange); }
  }
  function themePanel() {
    var cur = themeMode();
    return '<div class="panel"><h2>Appearance</h2><p class="note">Choose how the app looks on this phone. System follows your phone setting.</p>' +
      '<div class="fchips" role="group" aria-label="Theme">' + [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(function (x) {
        return '<button type="button" class="chip' + (cur === x[0] ? ' on' : '') + '" data-act="theme" data-v="' + x[0] + '" aria-pressed="' + (cur === x[0]) + '">' + x[1] + '</button>';
      }).join('') + '</div></div>';
  }

  function settingsView() {
    return shell('settings', '<div class="top"><h1>Settings</h1></div>' +
      '<div class="cfgwrap">' + accountPanel() + themePanel() +
      listPanel('Types', 'cats', 'The choices shown when you tag a recipe, like Breakfast or Dessert. Rename a type by editing it. Use the arrows to change the order.') +
      listPanel('Cuisines', 'cuisines', 'The cuisine suggestions. A new cuisine you type on a recipe is added here for you.') +
      listPanel('Tags', 'tags', 'Free tags come from your recipes. You can rename or remove them here. Add new ones while editing a recipe.') +
      '<div class="panel"><h2>Bulk import</h2><p class="note">A one-time import of many recipe links, for example from a Google Keep export.</p><div><a class="btn" href="#/bulk">Open bulk import</a> <a class="btn" href="#/tag">Tag recipes</a> <a class="btn" href="#/nutri">Nutrition batch</a></div></div></div>');
  }

  function ingItems(r, scale) {
    return r.ingredients.map(function (i) {
      if (i.h != null) { return '<li class="ghead">' + esc(i.h) + '</li>'; }
      return '<li><span class="q">' + esc(amount(i, scale)) + '</span><span>' + esc(i.n) + '</span></li>';
    }).join('');
  }

  function recipeView(r) {
    autoEstimate(r);
    var sv = servingsOf(r);
    var scale = sv / r.servings;
    var num = 0;
    var chips = (r.cat || []).map(function (t) { return '<span class="tag cat">' + esc(t) + '</span>'; }).join('') +
      (r.cuisine ? '<span class="tag cui">' + esc(r.cuisine) + '</span>' : '') +
      (r.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
    return shell('library',
      '<div class="detail"><div class="left"><a class="back" href="#/">' + IC.back + 'All recipes</a>' +
      '<div class="hero" aria-hidden="true" style="background:' + ph(r.id) + '">' + esc(r.title.charAt(0).toUpperCase()) + imgTag(r) + '</div>' + photoBar(r) +
      '<div><h1 class="hero-t">' + esc(r.title) + '</h1><p class="meta" style="margin-top:8px;font-size:14px">' + esc(metaText(r)) + '</p>' + sourceLine(r) + creditLine(r) + '</div>' +
      pickRow('r', r.id) +
      '<div class="actions"><a class="btn primary big" href="#/cook/' + esc(r.id) + '">' + IC.play + 'Cook</a>' +
      '<button class="btn outline big" data-act="addplan" data-id="' + esc(r.id) + '">Add to plan</button></div>' +
      '<div class="actions"><a class="btn" href="#/edit/' + esc(r.id) + '">Edit recipe</a>' +
      '<button class="btn danger" data-act="del" data-id="' + esc(r.id) + '">' + (ui.confirmDel === r.id ? 'Tap again to delete' : 'Delete') + '</button></div>' + nutritionPanel(r) + nutritionPanel(r, 'review') + flagsPanel(r) + '</div>' +
      '<div class="right"><section class="panel"><div class="row"><h2>Ingredients</h2><div class="stepper"><span class="meta" style="font-size:14px">Servings</span>' +
      '<button data-act="sv-" data-id="' + esc(r.id) + '" aria-label="Fewer servings">−</button><b>' + sv + '</b>' +
      '<button data-act="sv+" data-id="' + esc(r.id) + '" aria-label="More servings">+</button></div></div>' +
      '<ul class="ings">' + ingItems(r, scale) + '</ul></section>' +
      '<section class="panel"><h2>Steps</h2><ol class="steps">' + r.steps.map(function (s) {
        if (s.h != null) { return '<li class="shead">' + esc(s.h) + '</li>'; }
        num++;
        return '<li><span class="n">' + num + '</span><span>' + esc(s.t) + '</span></li>';
      }).join('') + '</ol></section></div></div>');
  }

  function stepSize(t) {
    var n = t.length;
    return n <= 90 ? 'sz1' : (n <= 170 ? 'sz2' : (n <= 320 ? 'sz3' : 'sz4'));
  }

  var CK_ICON = '<svg class="ck" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14301A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function cookDoneMap(id) {
    if (!ui.cookDone[id]) {
      var m = {};
      try { var sv = sessionStorage.getItem('recipeapp.cookdone.' + id); if (sv) { m = JSON.parse(sv) || {}; } } catch (e) { m = {}; }
      ui.cookDone[id] = m;
    }
    return ui.cookDone[id];
  }
  function cookCountText(r) {
    var m = cookDoneMap(r.id);
    var total = 0;
    var done = 0;
    r.ingredients.forEach(function (i, k) { if (i.h == null) { total++; if (m[k]) { done++; } } });
    return done + ' of ' + total + ' done';
  }
  var ING_SKIP = /^(and|or|of|the|for|with|to|a|an|fresh|freshly|finely|roughly|coarsely|chopped|minced|sliced|diced|grated|shredded|divided|large|small|medium|extra|virgin|extravirgin|low|sodium|lowsodium|sweet|whole|plus|more|cut|into|pieces|about|links|optional|taste|cup|cups|tbsp|tsp|oz|lb|lbs|package|packages|pinch|dash|ground|plain|good|quality|boneless|skinless|cooked|uncooked|raw|ripe|any|your|favorite|such|as|like|in|on|at|from|each|per|if|needed|desired|room|temperature|softened|melted|drained|rinsed|peeled|seeded|trimmed|packed|heaping|level|stick|sticks|can|cans|jar|jars)$/;
  function ingWords(name) {
    var t = String(name || '').toLowerCase().replace(/\([^)]*\)/g, ' ').split(',')[0].replace(/[^a-z\s-]/g, ' ').replace(/-/g, ' ');
    var out = [];
    t.split(/\s+/).forEach(function (w) {
      if (w.length < 3 || ING_SKIP.test(w)) { return; }
      out.push(w.replace(/(ies)$/, 'y').replace(/(es|s)$/, ''));
    });
    return out;
  }
  function stepIngIdx(r, text) {
    var low = ' ' + String(text || '').toLowerCase().replace(/[^a-z\s]/g, ' ') + ' ';
    var found = [];
    r.ingredients.forEach(function (i, k) {
      if (i.h != null) { return; }
      var hit = ingWords(i.n).some(function (w) { return new RegExp('\\b' + w + '(s|es)?\\b').test(low) || (w.slice(-1) === 'y' && new RegExp('\\b' + w.slice(0, -1) + 'ies\\b').test(low)); });
      if (hit) { found.push(k); }
    });
    return found;
  }
  function cookIngItems(r, scale, only) {
    var m = cookDoneMap(r.id);
    return r.ingredients.map(function (i, k) {
      if (only && only.indexOf(k) < 0) { return ''; }
      if (i.h != null) { return only ? '' : '<li class="ghead">' + esc(i.h) + '</li>'; }
      var on = !!m[k];
      return '<li class="cil"><button type="button" class="ci' + (on ? ' done' : '') + '" data-act="ing-tick" data-i="' + k + '" data-ci="' + k + '" aria-pressed="' + on + '">' +
        '<span class="cbox">' + CK_ICON + '</span><span class="q">' + esc(amount(i, scale)) + '</span><span class="nm">' + esc(i.n) + '</span></button></li>';
    }).join('');
  }

  function cookPanel(r, st, scale) {
    if (!ui.cookSheet) { return ''; }
    var idx = stepIngIdx(r, st.t);
    var all = !!ui.cookAll;
    var total = r.ingredients.filter(function (i) { return i.h == null; }).length;
    var body = all ? cookIngItems(r, scale) : cookIngItems(r, scale, idx);
    if (!all && !idx.length) { body = '<li class="cnone">No ingredients are named in this step.</li>'; }
    return '<div class="cpanel" role="region" aria-label="Ingredients"><div class="chd"><div class="cseg" role="group" aria-label="Which ingredients">' +
      '<button type="button" class="' + (all ? '' : 'on') + '" data-act="cook-all" data-v="0">This step (' + idx.length + ')</button>' +
      '<button type="button" class="' + (all ? 'on' : '') + '" data-act="cook-all" data-v="1">All (' + total + ')</button></div>' +
      '<button type="button" class="cclose" data-act="cook-sheet">Close</button></div><ul class="clist">' + body + '</ul></div>';
  }

  function cookView(r) {
    if (ui.cookFor !== r.id) {
      ui.cookFor = r.id; ui.cookSheet = false; ui.cookDone[r.id] = null;
      try { sessionStorage.removeItem('recipeapp.cookdone.' + r.id); } catch (e) { /* ignore */ }
    }
    var sv = servingsOf(r);
    var scale = sv / r.servings;
    var cs = cookSteps(r);
    var n = cs.length;
    if (ui.step >= n) { ui.step = n - 1; }
    if (ui.step < 0) { ui.step = 0; }
    var st = cs[ui.step] || { t: '', ts: [], g: '' };
    var bars = '';
    for (var i = 0; i < n; i++) { bars += '<i class="' + (i <= ui.step ? 'on' : '') + '"></i>'; }
    var last = ui.step === n - 1;
    return '<div class="cook"><header class="cook-h"><a class="btn" href="#/recipe/' + esc(r.id) + '">' + IC.x + '<span class="xt">Exit</span></a>' +
      '<div class="info"><b>' + esc(r.title) + '</b><span>Step ' + (ui.step + 1) + ' of ' + n + '</span></div>' +
      '<div class="stepper"><span class="meta slbl" style="font-size:14px">Servings</span><button data-act="sv-" data-id="' + esc(r.id) + '" aria-label="Fewer servings">−</button><b>' + sv +
      '</b><button data-act="sv+" data-id="' + esc(r.id) + '" aria-label="More servings">+</button></div>' +
      '<div class="bars" aria-hidden="true">' + bars + '</div></header>' +
      '<div class="cook-b"><section class="cook-main">' + (st.g ? '<div class="grp">' + esc(st.g) + '</div>' : '') +
      '<div class="bigstep ' + stepSize(st.t) + '">' + esc(st.t) + '</div>' +
      (st.ts.length ? '<div class="timer">' + (st.ts.length > 1 ?
        '<button type="button" class="t tmulti" id="tm" data-act="t-cycle" aria-label="Switch time">' + fmtClock(timerLeft()) + '</button>' :
        '<div class="t" id="tm">' + fmtClock(timerLeft()) + '</div>') +
        '<span class="tgap"></span><button class="btn primary big tic" id="tstart" data-act="t-toggle" aria-label="Start timer">' + CIC.play + '</button>' +
        '<button class="btn big tic" data-act="t-reset" aria-label="Reset timer">' + CIC.reset + '</button>' +
        '<button class="btn big tadd" data-act="t-add">+1m</button></div>' : '') +
      '</section><aside class="cook-side"><h3>Ingredients <span class="cdn">' + cookCountText(r) + '</span></h3><ul>' + cookIngItems(r, scale) + '</ul></aside></div>' +
      '<footer class="cook-f">' + cookPanel(r, st, scale) + '<button type="button" class="btn cook-ibtn' + (ui.cookSheet ? ' open' : '') + '" data-act="cook-sheet" aria-expanded="' + (ui.cookSheet ? 'true' : 'false') + '"><span class="cil1">Ingredients</span><span class="cdot"> \u00B7 </span><span class="cdn">' + cookCountText(r) + '</span></button>' +
      '<button class="btn big cprev" data-act="c-prev" aria-label="Previous step"' + (ui.step === 0 ? ' disabled' : '') + '>' + CIC.back + '<span class="cpt">Previous</span></button>' +
      (last ? '<a class="btn primary big" style="flex:2" href="#/recipe/' + esc(r.id) + '">Done</a>' :
        '<button class="btn primary big" style="flex:2" data-act="c-next">Next step</button>') + '</footer></div>';
  }

  var PLI = {
    cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.5l2 10h10l2-7.5H6.5"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
    ov: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="12" r="5.5"/><circle cx="14.5" cy="12" r="5.5"/></svg>',
    plate: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="2.6"/><path d="M3.2 4.5v4.2c0 1 .8 1.6 1.6 1.6s1.6-.6 1.6-1.6V4.5M4.8 4.5v15M20.8 19.5v-15c-1.6 1-2.3 3.2-2.3 5.5v3h2.3"/></svg>'
  };

  function planNutri(r) {
    if (!hasNutri(r)) { return null; }
    var c = calcNutrition(r);
    if (!c.used) { return null; }
    return { kcal: c.per.kcal || 0, net: Math.max(0, (c.per.carbs || 0) - (c.per.fiber || 0)), sug: c.per.sugars || 0, inc: c.gap.length > 0, fit: fitOf(r) };
  }

  var estTried = {};

  function autoEstimate(r) {
    if (!sb || !cloud.user || !r || !r.nm || !hasNutri(r)) { return; }
    var c = calcNutrition(r);
    var zl = [];
    var zk = [];
    c.items.forEach(function (it) {
      var m = it.m;
      if (!m || !m.food || m.skip || m.est || it.res.g || it.ing.q == null || zk.length >= 20) { return; }
      var k = r.id + '|' + it.key;
      if (estTried[k] || zk.indexOf(it.key) >= 0) { return; }
      estTried[k] = true; zk.push(it.key); zl.push({ n: it.ing.n, u: it.ing.u || '' });
    });
    if (!zl.length) { return; }
    var rid = r.id;
    setTimeout(function () {
      sb.functions.invoke(NUTRI_FN, { body: { estimate: zl } }).then(function (res) {
        var rr = byId(rid);
        if (res.error || !res.data || !rr || !rr.nm) { return; }
        var got = {};
        (res.data.estimates || []).forEach(function (e) { if (e && e.grams > 0) { got[e.i] = e.grams; } });
        zk.forEach(function (key, i) {
          var m = rr.nm[key];
          if (m && !m.est) { m.est = got[i] > 0 ? { per: got[i] } : { none: true }; }
        });
        save(); rerender();
      }, function () { /* try again next time */ });
    }, 0);
  }

  function dayList(a) {
    return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  }

  function planSummary(days, planned) {
    if (!planned) { return ''; }
    var cnt = 0, kc = 0, nc = 0, sg = 0, fit = 0, chk = 0, ovr = 0;
    var none = [], inc = [];
    days.forEach(function (x, i) {
      if (!x.r) { return; }
      var n = x.n;
      if (!n) { none.push(DAYNAMES[i]); return; }
      cnt++; kc += n.kcal; nc += n.net; sg += n.sug;
      if (n.inc) { inc.push(DAYNAMES[i]); }
      if (n.fit) { if (n.fit.s === 'over') { ovr++; } else if (n.fit.s === 'check') { chk++; } else if (n.fit.s === 'fit') { fit++; } }
    });
    var h = '<div class="pnsum"><div class="pnh"><b>Nutrition, average per dinner</b><span>' + cnt + ' of ' + planned + ' counted</span></div>';
    if (cnt) {
      h += '<div class="pngrid"><div class="ncell"><b>' + Math.round(kc / cnt) + '</b><span>Calories</span></div>' +
        '<div class="ncell"><b>' + fmtN('netcarbs', nc / cnt) + ' g</b><span>Net carbs</span></div>' +
        '<div class="ncell"><b>' + fmtN('sugars', sg / cnt) + ' g</b><span>Sugars</span></div></div>';
      if (hasRules()) {
        h += '<div class="pnchips">' + (fit ? '<span class="fitl fit-fit">' + fit + ' fit</span>' : '') + (chk ? '<span class="fitl fit-check">' + chk + ' check</span>' : '') + (ovr ? '<span class="fitl fit-over">' + ovr + ' over</span>' : '') + '</div>';
      }
    }
    var notes = [];
    if (none.length) { notes.push(dayList(none) + (none.length > 1 ? ' have' : ' has') + ' no nutrition yet. ' + (none.length > 1 ? 'They are' : 'It is') + ' left out of the average.'); }
    if (inc.length) { notes.push(dayList(inc) + (inc.length > 1 ? ' are' : ' is') + ' incomplete, so ' + (inc.length > 1 ? 'their numbers are' : 'its numbers are') + ' low.'); }
    if (!cnt) { notes.push('Calculate nutrition on a planned recipe to see totals here.'); }
    if (notes.length) { h += '<p class="note">' + esc(notes.join(' ')) + '</p>'; }
    return h + '</div>';
  }

  function planView() {
    var now = new Date();
    var mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) + ui.weekOffset * 7);
    var todayKey = dkey(now);
    var days = [];
    var planned = 0;
    var mins = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
      var k = dkey(d);
      var r = db.plan[k] ? byId(db.plan[k]) : null;
      if (r) { planned++; mins += (r.prep || 0) + (r.cook || 0); }
      days.push({ d: d, k: k, r: r, n: r ? planNutri(r) : null });
    }
    var end = days[6].d;
    var label = MONTHS[mon.getMonth()] + ' ' + mon.getDate() + ' – ' + (end.getMonth() !== mon.getMonth() ? MONTHS[end.getMonth()] + ' ' : '') + end.getDate();
    return shell('plan',
      '<div class="top plantop"><h1>Weekly Plan</h1><span class="sp"></span><div class="weeknav">' +
      '<button class="btn" data-act="wk-" aria-label="Previous week">' + IC.prev + '</button><b>' + label + '</b>' +
      '<button class="btn" data-act="wk+" aria-label="Next week">' + IC.next + '</button></div>' +
      '<div class="plrow"><a class="plbtn" href="#/grocery" aria-label="Grocery list, ' + groceryData().left + ' left">' + PLI.cart + '<span>Grocery List</span></a>' +
      '<a class="plbtn" href="#/shared" aria-label="Shared items">' + PLI.ov + '<span>Shared Items</span></a>' +
      '<div class="plread" role="status" aria-label="' + planned + ' of 7 dinners planned"><div class="r">' + PLI.plate + '<span class="v">' + planned + ' of 7</span></div><span>Dinners Planned</span></div></div></div>' +
      '<div class="ktime"><span class="kl">Total Cooking Time <small>(prep plus cook)</small></span><b class="kv">' + (mins ? Math.floor(mins / 60) + ' hr ' + (mins % 60) + ' min' : '—') + '</b></div>' +
      planSummary(days, planned) +
      '<div class="week">' + days.map(function (x, i) {
        var inner;
        if (x.r) {
          inner = '<div class="slot"><a href="#/recipe/' + esc(x.r.id) + '" style="display:flex;flex-direction:column;flex:1"><div class="photo" aria-hidden="true" style="background:' + ph(x.r.id) + '">' +
            esc(x.r.title.charAt(0).toUpperCase()) + imgTag(x.r) + '</div><div class="b"><div class="t">' + esc(x.r.title) + '</div><div class="meta">' + esc(timeText(x.r) || x.r.servings + ' servings') + '</div>' +
            (x.n ? '<div class="pnl">' + (x.n.inc ? '~' : '') + Math.round(x.n.kcal) + ' kcal · ' + fmtN('netcarbs', x.n.net) + ' g net carbs' + (x.n.inc ? ' · incomplete' : '') + '</div>' + (x.n.fit ? fitChip(x.r) : '') : '<div class="pnl pnl-none">No nutrition yet</div>') + '</div></a>' +
            '<button class="x" data-act="plan-clear" data-k="' + x.k + '" aria-label="Remove ' + esc(x.r.title) + ' from ' + DAYNAMES[i] + '"><span class="xt">Remove</span><span class="xi" aria-hidden="true">\u00D7</span></button></div>';
        } else {
          inner = '<button class="addslot" data-act="plan-add" data-k="' + x.k + '">+ Add dinner</button>';
        }
        return '<div class="day' + (x.r ? '' : ' noslot') + '"><div class="dl' + (x.k === todayKey ? ' today' : '') + '">' + DAYNAMES[i] + ' ' + x.d.getDate() + '</div>' + inner + '</div>';
      }).join('') + '</div>' +
      (ui.pToast ? '<div class="ptoast" role="status"><span>' + esc(ui.pToast.msg) + '</span>' + (ui.pToast.k ? '<button type="button" data-act="p-undo">Undo</button>' : '') + '</div>' : ''));
  }

  /* ---------- import from screenshots ---------- */

  var SHOT_MAX = 8;
  var shotUi = { list: [], msg: '', busy: false };

  function shotsPanel() {
    var h = '<div class="panel"><h2>Screenshots</h2><p class="note">Add the screenshots of one recipe, in order, like from TikTok or Snapchat. The app reads the text in them and shows the result on the next screen for you to check. Nothing is saved until you save. ' +
      'The images are sent to Google’s Gemini service to be read. On its free tier, Google may use them to improve its products, so crop out or skip anything personal.</p>';
    if (shotUi.list.length) {
      h += '<div class="slist">' + shotUi.list.map(function (s, n) {
        return '<div class="sitem"><img src="' + esc(s.url) + '" alt="Screenshot ' + (n + 1) + '"><div class="sbtns"><span class="sn">' + (n + 1) + '</span>' +
          '<button class="rowx" data-act="shot-up" data-n="' + n + '" aria-label="Move earlier"' + (n === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button class="rowx" data-act="shot-down" data-n="' + n + '" aria-label="Move later"' + (n === shotUi.list.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '<button class="rowx" data-act="shot-del" data-n="' + n + '" aria-label="Remove">×</button></div></div>';
      }).join('') + '</div>';
    }
    if (shotUi.msg) { h += '<p class="note warn">' + esc(shotUi.msg) + '</p>'; }
    h += '<input type="file" accept="image/*" multiple id="sfile" hidden data-shots="1">' +
      '<div class="actions"><button class="btn" data-act="shot-add"' + (shotUi.busy || shotUi.list.length >= SHOT_MAX ? ' disabled' : '') + '>' + (shotUi.list.length ? 'Add more' : 'Choose screenshots') + '</button>' +
      '<button class="btn primary big" data-act="shot-read"' + (shotUi.busy || !shotUi.list.length ? ' disabled' : '') + '>' + (shotUi.busy ? 'Working...' : 'Read these screenshots') + '</button></div>' +
      '<p class="meta" style="font-size:12px">Up to ' + SHOT_MAX + ' images. Order matters: first screenshot first.</p></div>';
    return h;
  }

  function shotClear() {
    shotUi.list.forEach(function (s) { try { URL.revokeObjectURL(s.url); } catch (e) { /* ignore */ } });
    shotUi.list = [];
  }

  function shotAdd(files) {
    var room = SHOT_MAX - shotUi.list.length;
    var arr = Array.prototype.slice.call(files || [], 0, Math.max(0, room));
    if (!arr.length) { return; }
    shotUi.msg = (files.length > room) ? 'Only ' + SHOT_MAX + ' screenshots fit. The rest were left out.' : '';
    shotUi.busy = true; rerender();
    Promise.all(arr.map(function (f) {
      if (!/^image\//i.test(f.type || '')) { return Promise.resolve(null); }
      return photoResizer(f, 1800, 0.8).then(function (b) { return { blob: b, url: URL.createObjectURL(b) }; }, function () { return null; });
    })).then(function (res) {
      shotUi.busy = false;
      var bad = 0;
      res.forEach(function (x) { if (x) { shotUi.list.push(x); } else { bad++; } });
      if (bad) { shotUi.msg = bad + ' file(s) could not be read as images. Try JPEG or PNG.'; }
      rerender();
    });
  }

  function blobB64(b) {
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onload = function () { var t = String(fr.result || ''); ok(t.slice(t.indexOf(',') + 1)); };
      fr.onerror = function () { no(new Error('read')); };
      fr.readAsDataURL(b);
    });
  }

  function shotRead() {
    if (shotUi.busy || !shotUi.list.length) { return; }
    if (!sb || !cloud.user) { shotUi.msg = 'Sign in under Settings to import from screenshots.'; rerender(); return; }
    shotUi.busy = true; shotUi.msg = ''; rerender();
    Promise.all(shotUi.list.map(function (s) { return blobB64(s.blob).then(function (d) { return { d: d, m: 'image/jpeg' }; }); })).then(function (arr) {
      return sb.functions.invoke(NUTRI_FN, { body: { shots: arr } });
    }).then(function (res) {
      shotUi.busy = false;
      if (res.error || !res.data || !res.data.recipe) {
        return fnError(res.error).then(function (m) { shotUi.msg = m; rerender(); });
      }
      var rec = res.data.recipe;
      ui.reorder = false; ui.sreorder = false; ui.focusRow = null;
      var d = linkDraft(rec, 'screenshots', (ui.draft && ui.draft.cat) || []);
      d.src = ''; d.img = ''; d.shots = true; d.pick = null; d.unclear = rec.unclear || [];
      d.original = 'Read from ' + shotUi.list.length + ' screenshot(s)\n\n' + (rec.title || '') + '\n\nIngredients\n' + (rec.ingredients || []).join('\n') + '\n\nInstructions\n' + (rec.steps || []).join('\n');
      ui.draft = d;
      rerender();
    }, function () { shotUi.busy = false; shotUi.msg = 'Could not prepare the images. Try again.'; rerender(); });
  }

  function importView() {
    var tabs = '<div class="tabs"><button class="' + (ui.importTab === 'text' ? 'on' : '') + '" data-act="itab" data-v="text">Paste text</button>' +
      '<button class="' + (ui.importTab === 'link' ? 'on' : '') + '" data-act="itab" data-v="link">Web link</button>' +
      '<button class="' + (ui.importTab === 'shots' ? 'on' : '') + '" data-act="itab" data-v="shots">Screenshots</button></div>';
    var body;
    if (ui.importTab === 'shots') {
      body = ui.draft ? draftHtml('import') : shotsPanel();
    } else if (ui.importTab === 'link') {
      body = ui.draft ? draftHtml('import') : '<div class="panel"><h2>Web link</h2><p class="note">Paste the address of a recipe page. The app reads the recipe data the page includes, then shows it on the next screen for you to check. Nothing is saved until you save. Some sites block this or have no recipe data. Then copy the page text and use Paste text.</p>' +
        '<label for="linkurl" class="lab">Recipe link</label><input id="linkurl" class="inp" type="url" inputmode="url" placeholder="https://" value="' + esc(ui.linkUrl) + '" data-field="linkUrl">' +
        (ui.linkMsg ? '<p class="note warn">' + esc(ui.linkMsg) + '</p>' : '') +
        '<button class="btn primary big" data-act="i-link"' + (ui.linkBusy ? ' disabled' : '') + '>' + (ui.linkBusy ? 'Reading the page...' : 'Read this link') + '</button></div>';
    } else if (!ui.draft) {
      body = '<div class="panel"><h2>Paste a recipe</h2><p class="note">Paste from Google Keep or a web page. Nothing is saved until you check it on the next screen.</p>' +
        '<label for="paste" class="lab">Recipe text</label><textarea id="paste" class="paste" data-field="importText">' + esc(ui.importText) + '</textarea>' +
        (ui.aiMsg ? '<p class="note warn">' + esc(ui.aiMsg) + '</p>' : '') +
        '<div class="actions"><button class="btn primary big" data-act="i-read"' + (ui.aiBusy ? ' disabled' : '') + '>Read this recipe</button>' +
        '<button class="btn big" data-act="i-ai"' + (ui.aiBusy ? ' disabled' : '') + '>' + (ui.aiBusy ? 'AI is reading...' : 'Read with AI') + '</button></div>' +
        '<p class="note">Read with AI sends this text to Google Gemini. Use it when the normal reader gets the recipe wrong. You still check the result before anything is saved.</p></div>';
    } else {
      body = draftHtml('import');
    }
    return shell('import', '<div class="top"><h1>Import a recipe</h1><span class="sp"></span>' + tabs + '</div>' + body);
  }

  function editView(r) {
    return shell('library', '<div class="top stick"><a class="back" href="#/recipe/' + esc(r.id) + '">' + IC.back + 'Back to recipe</a><h1>Edit recipe</h1><span class="sp"></span>' +
      '<a class="btn" href="#/recipe/' + esc(r.id) + '" data-act="i-cancel">Cancel</a><button class="btn primary" data-act="i-save">Save recipe</button></div>' + draftHtml('edit'));
  }

  function shotPickHtml(d) {
    if (!shotUi.list.length) { return ''; }
    return '<div class="lab" style="margin-top:12px">Photo for this recipe (optional)</div><p class="note" style="margin-top:0">Tap one to use it. Tap again to clear. Screenshots may include app buttons or text.</p><div class="pgrid">' +
      shotUi.list.map(function (s, n) {
        return '<button class="pthumb' + (d.pick === n ? ' on' : '') + '" data-act="shot-pick" data-n="' + n + '" aria-label="Use screenshot ' + (n + 1) + ' as the photo" aria-pressed="' + (d.pick === n) + '"><img src="' + esc(s.url) + '" alt=""></button>';
      }).join('') + '</div>';
  }

  /* ---------- steps editor (cards) ---------- */

  function unglueSteps(list) {
    var out = [];
    (list || []).forEach(function (l) {
      var t = String(l);
      if (t.charAt(0) === '#' || !/\S\s*STEP\s*\d+\s*:/.test(t)) { out.push(l); return; }
      t.split(/\s*STEP\s*\d+\s*:\s*/).map(function (p) { return p.trim(); }).filter(Boolean).forEach(function (p) { out.push(p); });
    });
    return out;
  }

  function parseStepLines(str) {
    return String(str || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      return l.charAt(0) === '#' ? { h: true, t: l.replace(/^#+\s*/, '') } : { h: false, t: l };
    });
  }

  function stepItems(d) {
    if (!d.items) { d.items = parseStepLines(d.steps); }
    return d.items;
  }

  function syncSteps(d) {
    d.steps = stepItems(d).filter(function (x) { return x.t.trim(); }).map(function (x) { return x.h ? '# ' + x.t.trim() : x.t.trim(); }).join('\n');
  }

  function growBox(t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }

  /* Phone Cook mode: the screen is header + scrolling middle + footer. Shrink the step text until the middle fits. */
  function fitCook() {
    if (cur.name !== 'cook') { return; }
    var big = document.querySelector('.bigstep');
    var mid = document.querySelector('.cook-b');
    if (!big || !mid) { return; }
    big.style.fontSize = '';
    if (!window.matchMedia || !window.matchMedia('(max-width:860px)').matches) { return; }
    var size = parseFloat(window.getComputedStyle(big).fontSize) || 24;
    var guard = 0;
    while (mid.scrollHeight > mid.clientHeight + 1 && size > 15 && guard < 40) {
      size -= 1;
      big.style.fontSize = size + 'px';
      guard++;
    }
  }
  window.addEventListener('resize', function () { fitCook(); });

  function afterStepsRender() {
    var boxes = document.querySelectorAll('.sbox');
    for (var i = 0; i < boxes.length; i++) { growBox(boxes[i]); }
    var d = ui.draft;
    if (d && d.focusStep != null) {
      var el = document.querySelector('[data-sf="' + d.focusStep + '"]');
      d.focusStep = null;
      if (el) { el.focus(); try { el.setSelectionRange(0, 0); } catch (e) { /* ignore */ } }
    }
  }

  function stepsHtml(d) {
    var L = stepItems(d);
    var num = 0;
    var joined = 0;
    L.forEach(function (x) { if (!x.h) { joined += (x.t.match(/STEP\s*\d+\s*:/g) || []).length; } });
    var count = L.filter(function (x) { return !x.h; }).length;
    var sre = !!ui.sreorder;
    var out = '<div class="rowlab"><div class="lab">Steps</div><div class="sright"><span class="note" style="margin:0">' + count + (count === 1 ? ' step' : ' steps') + '</span>' +
      '<button type="button" class="btn" data-act="s-reorder">' + (sre ? 'Done' : 'Reorder') + '</button></div></div>' +
      '<p class="note" style="margin-top:0">' + (sre ? 'Drag a handle to move a step, or use the arrows. Tap Done when finished.' : 'Enter splits a step. Use the three dots to add, join or move a step.') + '</p>';
    if (sre) { /* no join banner while reordering */ }
    else if (joined > 0) {
      out += '<div class="sjoin"><div><b>' + joined + (joined === 1 ? ' step looks' : ' steps look') + ' joined together.</b> The text has markers like "STEP 2:" in the middle of a step.</div>' +
        '<button type="button" class="btn primary" data-act="s-split">Split at STEP markers</button></div>';
    } else if (d.stepMsg) {
      out += '<div class="sok"><span><b>' + esc(d.stepMsg) + '</b> Check them, then save.</span><button type="button" class="btn" data-act="s-undo">Undo</button></div>';
    }
    L.forEach(function (x, n) {
      if (!x.h) { num++; }
      var nx = L[n + 1];
      var label = x.h ? 'Heading' : 'Step ' + num;
      if (sre) {
        out += '<div class="srow' + (x.h ? ' hd' : '') + '" data-sri="' + n + '"><button type="button" class="grip" data-sgrip="' + n + '" aria-label="Drag ' + label + ' to move">⠿</button>' +
          '<span class="snum">' + (x.h ? 'H' : num) + '</span><span class="rtext">' + esc(x.t || '(empty)') + '</span>' +
          '<button type="button" class="rowx sm" data-act="s-up" data-n="' + n + '" aria-label="Move ' + label + ' up"' + (n === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button type="button" class="rowx sm" data-act="s-down" data-n="' + n + '" aria-label="Move ' + label + ' down"' + (n === L.length - 1 ? ' disabled' : '') + '>▼</button></div>';
        return;
      }
      out += '<div class="scard' + (x.h ? ' hd' : '') + '"><span class="snum">' + (x.h ? 'H' : num) + '</span>' +
        '<textarea class="inp sbox" rows="1" data-sf="' + n + '" aria-label="' + label + ' text" placeholder="' + (x.h ? 'Heading, like For the sauce' : 'Type the step') + '">' + esc(x.t) + '</textarea>' +
        '<button type="button" class="rowx sdots" data-act="s-menu" data-n="' + n + '" aria-label="Actions for ' + label + '" aria-haspopup="menu" aria-expanded="' + (d.smenu === n) + '">⋮</button>';
      if (d.smenu === n) {
        out += '<div class="smback" data-act="s-menu-close"></div><div class="smenu" role="menu">' +
          '<button type="button" role="menuitem" data-act="s-up" data-n="' + n + '"' + (n === 0 ? ' disabled' : '') + '>Move up</button>' +
          '<button type="button" role="menuitem" data-act="s-down" data-n="' + n + '"' + (n === L.length - 1 ? ' disabled' : '') + '>Move down</button>' +
          '<button type="button" role="menuitem" data-act="s-add-above" data-n="' + n + '">Add step above</button>' +
          '<button type="button" role="menuitem" data-act="s-add-below" data-n="' + n + '">Add step below</button>' +
          '<button type="button" role="menuitem" data-act="s-join" data-n="' + n + '"' + ((x.h || !nx || nx.h) ? ' disabled' : '') + '>Join with next step</button>' +
          '<button type="button" role="menuitem" data-act="s-head" data-n="' + n + '">' + (x.h ? 'Make step' : 'Make heading') + '</button>' +
          '<button type="button" role="menuitem" class="dtxt" data-act="s-del" data-n="' + n + '">Delete</button></div>';
      }
      out += '</div>';
    });
    if (sre) { return out; }
    return out + '<div class="actions"><button type="button" class="btn" data-act="s-addend">+ Step</button><button type="button" class="btn" data-act="s-addhead">+ Heading</button></div>';
  }

  function stepTyped(n, t) {
    var d = ui.draft;
    var L = stepItems(d);
    if (!L[n]) { return; }
    var v = t.value;
    if (v.indexOf('\n') < 0) { L[n].t = v; syncSteps(d); growBox(t); return; }
    if (L[n].h) { L[n].t = v.replace(/\s*\n+\s*/g, ' '); syncSteps(d); rerender(); return; }
    var parts = v.split('\n').map(function (p) { return p.trim(); });
    parts = parts.filter(function (p, i) { return p !== '' || i === parts.length - 1; });
    if (!parts.length) { parts = ['']; }
    L.splice.apply(L, [n, 1].concat(parts.map(function (p) { return { h: false, t: p }; })));
    d.focusStep = parts.length > 1 ? n + 1 : n;
    d.stepMsg = '';
    syncSteps(d);
    rerender();
  }

  function stepAction(act, n) {
    var d = ui.draft;
    if (!d) { return false; }
    var L = stepItems(d);
    var keep = false;
    d.smenu = null;
    if (act === 's-menu') { d.smenu = n; keep = true; }
    else if (act === 's-menu-close') { /* closed above */ }
    else if (act === 's-reorder') { ui.sreorder = !ui.sreorder; }
    else if (act === 's-up' && n > 0) { var a = L[n - 1]; L[n - 1] = L[n]; L[n] = a; }
    else if (act === 's-down' && n < L.length - 1) { var b = L[n + 1]; L[n + 1] = L[n]; L[n] = b; }
    else if (act === 's-add-above') { L.splice(n, 0, { h: false, t: '' }); d.focusStep = n; }
    else if (act === 's-add-below') { L.splice(n + 1, 0, { h: false, t: '' }); d.focusStep = n + 1; }
    else if (act === 's-join') { if (L[n + 1] && !L[n].h && !L[n + 1].h) { L[n].t = (L[n].t + ' ' + L[n + 1].t).trim(); L.splice(n + 1, 1); } }
    else if (act === 's-head') { L[n].h = !L[n].h; }
    else if (act === 's-del') { L.splice(n, 1); }
    else if (act === 's-addend') { L.push({ h: false, t: '' }); d.focusStep = L.length - 1; }
    else if (act === 's-addhead') { L.push({ h: true, t: '' }); d.focusStep = L.length - 1; }
    else if (act === 's-split') {
      d.stepUndo = L.map(function (x) { return { h: x.h, t: x.t }; });
      var out = [];
      L.forEach(function (x) {
        if (x.h) { out.push(x); return; }
        x.t.split(/\s*STEP\s*\d+\s*:\s*/).map(function (p) { return p.trim(); }).filter(Boolean).forEach(function (p) { out.push({ h: false, t: p }); });
      });
      d.items = out;
      d.stepMsg = 'Split into ' + out.filter(function (x) { return !x.h; }).length + ' steps.';
      syncSteps(d);
      return true;
    }
    else if (act === 's-undo') { if (d.stepUndo) { d.items = d.stepUndo; d.stepUndo = null; } }
    if (act !== 's-menu' && act !== 's-menu-close') { d.stepMsg = ''; }
    syncSteps(d);
    return true;
  }

  function draftHtml(mode) {
    var d = ui.draft;
    var missing = d.ingr.some(function (i) { return i.missing; });
    var left;
    if (mode === 'edit' && !d.original) {
      left = '<section class="panel"><h2>Tips</h2><p class="note">Use the headings to split ingredients and steps into groups, like "For the sauce". Each step is its own card, and you can turn a step into a heading from its three dots. Times in a step, like "bake 25 minutes", become timers in cooking mode.</p></section>';
    } else {
      left = '<section class="panel"><h2>' + (d.shots ? 'What was read from the screenshots' : (d.src ? 'What was read from the link' : 'What you pasted')) + '</h2><p class="note">Kept with the recipe.</p>' +
        ((d.shots || d.ai) && d.unclear && d.unclear.length ? '<p class="note warn">Could not read clearly: ' + esc(d.unclear.join('; ')) + '. Check the amounts and steps against your ' + (d.ai ? 'text' : 'screenshots') + '.</p>' : '') +
        '<div class="orig">' + esc(d.original) + '</div>' +
        (d.shots ? shotPickHtml(d) : '') +
        (mode === 'import' ? '<button class="btn" data-act="i-back">' + (d.shots ? 'Back to the screenshots' : 'Back to the text') + '</button>' : '') + '</section>';
    }
    if (mode === 'edit') {
      left += '<section class="panel"><h2>Fix with AI</h2><p class="note">Reads ' + (d.original ? 'the saved original text' : 'the recipe as it is now') + ' again with AI and replaces the title, servings, time, ingredients and steps in this form. Photo, categories and tags stay. Nothing is saved until you tap Save recipe. The text goes to Google Gemini.</p>' +
        (ui.reaiMsg ? '<p class="note warn">' + esc(ui.reaiMsg) + '</p>' : '') +
        '<div class="actions"><button class="btn" data-act="i-reai"' + (ui.reaiBusy ? ' disabled' : '') + '>' + (ui.reaiBusy ? 'AI is reading...' : 'Re-read with AI') + '</button>' +
        (ui.reaiUndo ? '<button class="btn" data-act="i-reundo">Undo AI changes</button>' : '') + '</div></section>';
    }
    var catList = db.config.cats.slice();
    d.cat.forEach(function (c) { if (catList.indexOf(c) < 0) { catList.push(c); } });
    var catChips = catList.map(function (c) {
      return '<button type="button" class="chip' + (d.cat.indexOf(c) >= 0 ? ' on' : '') + '" data-act="dcat" data-v="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    var rows = d.ingr.map(function (i, n) {
      if (ui.reorder) {
        var label = i.h != null ? i.h : ((i.qty || '') + ' ' + (i.name || '')).trim();
        return '<div class="irow rrow' + (i.h != null ? ' hrow' : '') + '" data-ri="' + n + '"><button class="grip" data-grip="' + n + '" aria-label="Drag to move">\u283F</button>' +
          '<span class="rtext">' + esc(label || '(empty)') + '</span></div>';
      }
      var acts = '<span class="racts"><button class="rowx" data-act="i-tohead" data-n="' + n + '" title="' + (i.h != null ? 'Make this an ingredient' : 'Make this a group heading') +
        '" aria-label="' + (i.h != null ? 'Make this an ingredient' : 'Make this a group heading') + '">' + (i.h != null ? IC.lst : IC.hd) + '</button>' +
        '<button class="rowx" data-act="i-delrow" data-n="' + n + '" aria-label="Remove">\u00D7</button></span>';
      if (i.h != null) {
        return '<div class="irow hrow"><input class="inp head" aria-label="Group heading" placeholder="Group heading, like For the sauce" data-ing="' + n + '" data-f="head" value="' + esc(i.h) + '">' + acts + '</div>';
      }
      return '<div class="irow"><input class="inp' + (i.missing ? ' warn' : '') + '" aria-label="Amount" data-ing="' + n + '" data-f="qty" value="' + esc(i.qty) + '">' +
        '<input class="inp" aria-label="Ingredient" data-ing="' + n + '" data-f="name" value="' + esc(i.name) + '">' + acts + '</div>';
    }).join('');
    var ingHead = '<div class="rowlab"><div class="lab">Ingredients</div><button class="btn" data-act="i-reorder">' + (ui.reorder ? 'Done' : 'Reorder') + '</button></div>' +
      '<p class="note" style="margin-top:0">' + (ui.reorder ? 'Drag the handle on a row to move it. Tap Done when finished.' :
        'New rows go below the row you last clicked. To move rows, tap Reorder, or press and hold a row on a touch screen.') + '</p>';
    var ingAdd = ui.reorder ? '' : '<div class="actions"><button class="btn" data-act="i-addrow">+ Ingredient</button><button class="btn" data-act="i-addhead">+ Group heading</button></div>';
    return '<div class="two">' + left +
      '<section class="panel"><h2>' + (mode === 'edit' ? 'Edit details' : 'Check before saving') + '</h2>' +
      (mode === 'edit' ? '' : '<p class="note">Nothing is saved yet.</p>') +
      '<div class="flex2"><div class="field"><label for="d-title">Title</label><input id="d-title" class="inp" data-field="title" value="' + esc(d.title) + '"></div>' +
      '<div class="field s"><label for="d-sv">Servings</label><input id="d-sv" class="inp" inputmode="numeric" data-field="servings" value="' + esc(d.servings) + '"></div>' +
      '<div class="field s"><label for="d-cook">Total min</label><input id="d-cook" class="inp" inputmode="numeric" data-field="cook" value="' + esc(d.cook) + '"></div></div>' +
      '<div class="lab">Type, cuisine and tags</div>' + pickRow('d', '') +
      ingHead + rows + ingAdd +
      (missing ? '<div class="warnnote">Some amounts were not found in your text. Please fill them in, or leave them blank.</div>' : '') +
      stepsHtml(d) +
      '<div class="actions"><a class="btn" href="' + (mode === 'edit' ? '#/recipe/' + esc(ui.editId) : '#/') + '" data-act="i-cancel">Cancel</a>' +
      '<button class="btn primary" data-act="i-save">Save recipe</button></div></section></div>';
  }

  function pickResults(k) {
    var q = (ui.pickQ || '').trim().toLowerCase();
    var all = db.recipes.slice();
    var list;
    if (!q) {
      all.sort(function (a, b) { return a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true }); });
      list = all.slice(0, 8);
    } else {
      list = all.filter(function (r) {
        if (r.title.toLowerCase().indexOf(q) >= 0) { return true; }
        if ((kindText(r) + ' ' + (r.tags || []).join(' ')).toLowerCase().indexOf(q) >= 0) { return true; }
        return r.ingredients.some(function (i) { return i.n && i.n.toLowerCase().indexOf(q) >= 0; });
      });
      list.sort(function (a, b) { return a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true }); });
    }
    if (!list.length) { return '<div class="empty">No recipes match.</div>'; }
    var note = q ? (list.length > 30 ? '<div class="pnote">Showing 30 of ' + list.length + '. Type more to narrow.</div>' : '') : '<div class="pnote">Type to search all ' + all.length + ' recipes.</div>';
    return list.slice(0, 30).map(function (r) {
      return '<button class="opt popt" data-act="plan-pick" data-id="' + esc(r.id) + '" data-k="' + k + '"><span class="pph" style="background:' + ph(r.id) + '">' +
        esc(r.title.charAt(0).toUpperCase()) + imgTag(r) + '</span><span class="ptt">' + esc(r.title) + '</span></button>';
    }).join('') + note;
  }

  function modalHtml() {
    var m = ui.modal;
    if (!m) { return ''; }
    var inner = '';
    if (/^g(add|new|clr|stap|item)$/.test(m.kind)) {
      inner = gSheet(m);
    } else if (m.kind === 'pick') {
      inner = '<h2>Pick a dinner</h2><input id="pq" class="search" type="search" placeholder="Search by name or ingredient" autocomplete="off" value="' + esc(ui.pickQ || '') + '">' +
        '<div id="pres" class="pres">' + pickResults(m.k) + '</div>';
    } else {
      var now = new Date();
      inner = '<h2>Pick a day</h2>';
      for (var i = 0; i < 14; i++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        var k = dkey(d);
        var cur3 = db.plan[k] ? byId(db.plan[k]) : null;
        inner += '<button class="opt" data-act="plan-pick" data-id="' + esc(m.id) + '" data-k="' + k + '">' +
          DAYNAMES[(d.getDay() + 6) % 7] + ' ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + '<span>' + (cur3 ? 'Replaces ' + esc(cur3.title) : 'Free') + '</span></button>';
      }
    }
    return '<div class="modal' + (/^g/.test(m.kind) ? ' gm' : '') + '" data-act="close"><div class="sheet" role="dialog" aria-modal="true">' + inner +
      '<button class="btn" data-act="close">Cancel</button></div></div>';
  }

  /* ---------- grocery list ---------- */

  var GSECS = ['Produce', 'Meat and seafood', 'Dairy and eggs', 'Bakery', 'Frozen', 'Pantry'];
  var GSTAP = ['salt', 'kosher salt', 'pepper', 'black pepper', 'salt and pepper', 'water', 'oil', 'olive oil', 'vegetable oil', 'canola oil', 'cooking spray'];
  var GDROP = {};
  ('fresh freshly large small medium chopped minced diced sliced boneless skinless cubed shredded grated crushed finely roughly thinly peeled trimmed halved drained rinsed packed toasted softened melted cold organic extra-virgin virgin low-sodium reduced-sodium unsalted salted divided optional').split(' ').forEach(function (w) { GDROP[w] = 1; });
  var GUM = {};
  function guDef(list, f, m, c) { list.split(' ').forEach(function (w) { GUM[w] = [f, m, c]; }); }
  guDef('tsp teaspoon teaspoons t', 'v', 1, 'tsp'); guDef('tbsp tablespoon tablespoons tbs tbsps', 'v', 3, 'tbsp'); guDef('cup cups c', 'v', 48, 'cup');
  guDef('oz ounce ounces', 'w', 1, 'oz'); guDef('lb lbs pound pounds', 'w', 16, 'lb'); guDef('g gram grams', 'g', 1, 'g'); guDef('kg kilogram kilograms', 'g', 1000, 'g');
  guDef('ml milliliter milliliters', 'm', 1, 'ml'); guDef('l liter liters litre litres', 'm', 1000, 'ml');

  function gSing(w) {
    if (w === 'leaves') { return 'leaf'; }
    if (/(us|ss|is)$/.test(w) || w === 'molasses') { return w; }
    if (/ies$/.test(w) && w.length > 4) { return w.slice(0, -3) + 'y'; }
    if (/(ch|sh|x|ss|o)es$/.test(w)) { return w.slice(0, -2); }
    if (/s$/.test(w) && w.length > 3) { return w.slice(0, -1); }
    return w;
  }
  function gPlural(w) { return /(ch|sh|s|x)$/.test(w) ? w + 'es' : (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's'); }

  function gKey(n, raw) {
    var s = String(n || '').toLowerCase().replace(/\([^)]*\)/g, ' ').split(',')[0];
    var ws = s.replace(/[^a-z\- ]/g, ' ').split(/\s+/).filter(Boolean);
    var out = [];
    ws.forEach(function (w, i) {
      if (GDROP[w]) { return; }
      if (w === 'ground' && !/^(beef|pork|turkey|chicken|lamb|sausage|veal|bison)$/.test(ws[i + 1] || '')) { return; }
      out.push(w);
    });
    if (!out.length) { out = ws; }
    if (!out.length) { return ''; }
    if (!raw) { out[out.length - 1] = gSing(out[out.length - 1]); }
    return out.join(' ');
  }

  function gGuess(key, units) {
    if (/\bfrozen\b/.test(key)) { return 'Frozen'; }
    if (/\b(paste|sauce|broth|stock|powder|flour|sugar|oil|vinegar|extract|seasoning|bouillon|syrup|honey|peanut|coconut|canned|dried|salt|black pepper|spice|cumin|paprika|oregano|cinnamon|vanilla|pasta|rice|bean|lentil|noodle|cereal|oat|cracker|nut|almond|walnut|pecan|cocoa|chocolate|baking|gnocchi|mustard|mayonnaise|ketchup)\b/.test(key)) { return 'Pantry'; }
    if (units.can || units.jar) { return 'Pantry'; }
    if (/\b(chicken|beef|pork|turkey|sausage|bacon|ham|salmon|shrimp|fish|cod|tilapia|steak|lamb|prosciutto|pancetta|tuna|brisket|rib|veal|bison|scallop|crab|lobster|tenderloin|thigh|breast|drumstick|roast)\b/.test(key)) { return 'Meat and seafood'; }
    if (/\b(milk|cream|butter|cheese|egg|yogurt|parmesan|mozzarella|cheddar|ricotta|feta|mascarpone|half-and-half)\b/.test(key)) { return 'Dairy and eggs'; }
    if (/\b(bread|bun|tortilla|bagel|pita|baguette|roll|naan)\b/.test(key)) { return 'Bakery'; }
    if (/\b(apple|asparagus|avocado|basil|banana|beet|pepper|broccoli|cabbage|carrot|cauliflower|celery|chive|cilantro|corn|cucumber|dill|eggplant|garlic|ginger|grape|herb|kale|leek|lemon|lettuce|lime|mushroom|onion|orange|parsley|potato|pumpkin|radish|rosemary|sage|scallion|shallot|spinach|squash|thyme|tomato|zucchini|berry|mint|jalapeno|arugula|cherry|peach|pear|fruit|leaf|green)\b/.test(key)) { return 'Produce'; }
    return 'Pantry';
  }

  function gState() {
    var c = db.config;
    if (!c.grocery) { c.grocery = {}; }
    var g = c.grocery;
    if (!g.off) { g.off = {}; }
    if (!g.ticked) { g.ticked = {}; }
    if (!g.manual) { g.manual = []; }
    if (!g.sections) { g.sections = []; }
    if (!g.staples) { g.staples = GSTAP.slice(); }
    if (!g.secMap) { g.secMap = {}; }
    if (!g.gone) { g.gone = {}; }
    return g;
  }

  function gWeek() {
    var now = new Date();
    var mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) + ui.weekOffset * 7);
    var days = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
      var k = dkey(d);
      days.push({ d: d, k: k, r: db.plan[k] ? byId(db.plan[k]) : null, i: i });
    }
    var end = days[6].d;
    var label = MONTHS[mon.getMonth()] + ' ' + mon.getDate() + ' – ' + (end.getMonth() !== mon.getMonth() ? MONTHS[end.getMonth()] + ' ' : '') + end.getDate();
    return { wk: dkey(mon), days: days, label: label };
  }

  function gSections(g) { return GSECS.concat(g.sections); }

  function gFmt(b) {
    var t = b.q;
    if (b.f === 'v') {
      if (t >= 48 - 1e-6) { var c = t / 48; return fmtQty(c) + ' cup' + (c > 1.001 ? 's' : ''); }
      if (t >= 3 - 1e-6) { return fmtQty(t / 3) + ' tbsp'; }
      return fmtQty(t) + ' tsp';
    }
    if (b.f === 'w') { return t >= 16 - 1e-6 ? fmtQty(t / 16) + ' lb' : fmtQty(t) + ' oz'; }
    if (b.f === 'g') { return t >= 1000 ? fmtQty(t / 1000) + ' kg' : Math.round(t) + ' g'; }
    if (b.f === 'm') { return t >= 1000 ? fmtQty(t / 1000) + ' l' : Math.round(t) + ' ml'; }
    return (fmtQty(t) + ' ' + (b.u ? (t > 1.001 ? gPlural(b.u) : b.u) : '')).trim();
  }

  // Everything the list shows for the week on screen.
  function groceryData() {
    var g = gState();
    var w = gWeek();
    var map = {};
    var sigParts = [];
    w.days.forEach(function (day) {
      if (!day.r || g.off[day.k]) { return; }
      sigParts.push(day.k + day.r.id);
      day.r.ingredients.forEach(function (ing) {
        if (ing.h != null) { return; }
        var key = gKey(ing.n);
        if (!key) { return; }
        var iu = ing.u;
        var cm = key.match(/^(.+) cloves?$/);
        var dsp = gKey(ing.n, true) || key;
        if (cm) { key = cm[1]; dsp = cm[1]; if (!String(ing.u || '').trim()) { iu = 'clove'; } }
        var it = map[key];
        if (!it) { it = map[key] = { key: key, name: key, disp: dsp, bk: {}, src: [], seen: {}, units: {}, hasNum: false }; }
        if (!it.seen[day.r.id]) { it.seen[day.r.id] = 1; it.src.push({ id: day.r.id, title: day.r.title, day: DAYNAMES[day.i] }); }
        var q = Number(ing.q);
        if (ing.q == null || isNaN(q) || q <= 0) { return; }
        var um = GUM[String(iu || '').toLowerCase().replace(/\./g, '').trim()];
        var f, m, cu;
        if (um) { f = um[0]; m = um[1]; cu = um[2]; } else { cu = gSing(String(iu || '').toLowerCase().replace(/\./g, '').trim()); f = 'u:' + cu; m = 1; }
        if (cu) { it.units[cu] = 1; }
        var bkey = f;
        if (!it.bk[bkey]) { it.bk[bkey] = { f: f.charAt(0) === 'u' ? 'u' : f, u: f.charAt(0) === 'u' ? cu : '', q: 0 }; }
        it.bk[bkey].q += q * m;
        it.hasNum = true;
      });
    });
    var sig = sigParts.join('|');
    var gone = (g.gone[w.wk] && g.gone[w.wk].sig === sig) ? g.gone[w.wk].keys : {};
    var stap = {};
    g.staples.forEach(function (s) { var k = gKey(s); if (k) { stap[k] = 1; } });
    var tick = g.ticked[w.wk] || {};
    var items = [];
    Object.keys(map).forEach(function (key) {
      var it = map[key];
      var parts = Object.keys(it.bk).map(function (b) { return gFmt(it.bk[b]); }).filter(Boolean);
      var onlyUnitless = Object.keys(it.bk).length === 1 && it.bk.u && !it.bk.u.u;
      var nm = it.disp;
      if (onlyUnitless && it.bk.u.q <= 1.001) { nm = it.name; }
      if (onlyUnitless && it.bk.u.q > 1.001 && nm === it.name) { var wds = nm.split(' '); wds[wds.length - 1] = gPlural(wds[wds.length - 1]); nm = wds.join(' '); }
      var sec = g.secMap[key];
      if (!sec || gSections(g).indexOf(sec) < 0) { sec = gGuess(key, it.units); }
      items.push({ id: key, key: key, qty: parts.join(' + '), name: nm, sec: sec, src: it.src, manual: false, staple: !!stap[key], gone: !!gone[key], ticked: !!tick[key] });
    });
    g.manual.forEach(function (m) {
      var sec = gSections(g).indexOf(m.sec) >= 0 ? m.sec : 'Pantry';
      items.push({ id: 'm:' + m.id, key: 'm:' + m.id, qty: m.a || '', name: m.n, sec: sec, src: [], manual: true, staple: false, gone: false, ticked: !!m.t });
    });
    var shown = items.filter(function (x) { return !x.gone && (!x.staple || ui.gStap); });
    var hiddenStaples = items.filter(function (x) { return !x.gone && x.staple; }).length;
    var left = shown.filter(function (x) { return !x.ticked; }).length;
    return { g: g, w: w, sig: sig, items: items, shown: shown, hiddenStaples: hiddenStaples, left: left, total: shown.length };
  }

  function gGroup(data) {
    var secs = gSections(data.g);
    var by = {};
    secs.forEach(function (s) { by[s] = []; });
    data.shown.forEach(function (x) { by[x.sec].push(x); });
    secs.forEach(function (s) { by[s].sort(function (a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; }); });
    return { secs: secs, by: by };
  }

  function gRow(x) {
    var q = x.qty ? '<span class="gq">' + esc(x.qty) + '</span>' : '<span class="gq"></span>';
    return '<div class="gr' + (x.ticked ? ' dn' : '') + '"><button type="button" class="gck" data-act="g-tick" data-key="' + esc(x.key) + '" aria-pressed="' + x.ticked + '" aria-label="Tick ' + esc(x.name) + '"><span class="cbox">' + CK_ICON + '</span></button>' +
      '<button type="button" class="gbody" data-act="g-item" data-key="' + esc(x.key) + '">' + q + '<span class="gn">' + esc(x.name) + '</span>' +
      (x.src.length ? '<span class="gsrc" title="Used in ' + x.src.length + ' meal' + (x.src.length > 1 ? 's' : '') + '">' + x.src.length + '</span>' : '') + '</button></div>';
  }

  function groceryView() {
    var data = groceryData();
    var grp = gGroup(data);
    var planned = data.w.days.filter(function (d) { return d.r; }).length;
    var chips = data.w.days.map(function (d) {
      var on = d.r && !data.g.off[d.k];
      return '<button type="button" class="gd' + (on ? ' on' : '') + '" data-act="g-day" data-k="' + d.k + '"' + (d.r ? '' : ' disabled') + ' aria-pressed="' + !!on + '">' +
        DAYNAMES[d.i] + '<i>' + (d.r ? esc(d.r.title) : 'none') + '</i></button>';
    }).join('');
    var body = '';
    if (!planned) {
      body = '<p class="note">No dinners are planned for this week. Add dinners on the <a href="#/plan">Plan page</a> and the list builds itself.</p>';
    } else {
      grp.secs.forEach(function (s) {
        var list = grp.by[s];
        var custom = GSECS.indexOf(s) < 0;
        if (!list.length && !custom) { return; }
        var l = list.filter(function (x) { return !x.ticked; }).length;
        body += '<div class="gsec"><span>' + esc(s) + '</span><small>' + (list.length ? l + ' left' : 'empty') + '</small></div>' + list.map(gRow).join('');
      });
      if (!data.shown.length) { body += '<p class="note">Nothing on the list. Turn a day on above, or tap + to add an item.</p>'; }
    }
    var stap = data.hiddenStaples || ui.gStap ?
      '<div class="gstap"><span>' + (ui.gStap ? 'Showing staples' : data.hiddenStaples + ' staple' + (data.hiddenStaples === 1 ? '' : 's') + ' hidden') + '</span>' +
      '<span><button type="button" class="glink" data-act="g-stap-toggle">' + (ui.gStap ? 'Hide' : 'Show') + '</button> · <button type="button" class="glink" data-act="g-stap-edit">Edit</button></span></div>' : '<div class="gstap"><span>No staples hidden</span><button type="button" class="glink" data-act="g-stap-edit">Edit</button></div>';
    var toast = ui.gToast ? '<div class="gtoast" role="status"><span>' + esc(ui.gToast.msg) + '</span>' + (ui.gToast.undo ? '<button type="button" data-act="g-undo">Undo</button>' : '') + '</div>' : '';
    return shell('plan',
      '<div class="gtop"><a class="btn" href="#/plan" aria-label="Back to plan">' + CIC.back + '</a><div class="gttl"><h1>Grocery list</h1><span>' + esc(data.w.label) + ' · ' + data.left + ' of ' + data.total + ' left</span></div>' +
      '<button type="button" class="btn primary" data-act="g-add-open" aria-label="Add item, add section or clear">' + IC.plus + '</button></div>' +
      '<div class="gdays" role="group" aria-label="Days to shop for">' + chips + '</div>' +
      '<div class="glist">' + body + stap + '</div>' + toast +
      '<div class="gbar"><button type="button" class="btn primary big" data-act="g-share"><span>Share list</span></button><button type="button" class="btn big gcopy" data-act="g-copy" aria-label="Copy list">Copy</button></div>');
  }

  function gText() {
    var data = groceryData();
    var grp = gGroup(data);
    var lines = ['Grocery list (' + data.w.label + ')'];
    grp.secs.forEach(function (s) {
      var l = grp.by[s].filter(function (x) { return !x.ticked; });
      if (!l.length) { return; }
      lines.push('', s);
      l.forEach(function (x) { lines.push('- ' + (x.qty ? x.qty + ' ' : '') + x.name); });
    });
    return lines.join('\n');
  }

  function gNavH() {
    var n = document.querySelector('.nav');
    var h = n && window.innerWidth <= 860 ? n.offsetHeight : 0;
    document.documentElement.style.setProperty('--navh', h + 'px');
  }

  window.addEventListener('resize', gNavH);

  function gToastSet(msg, undo) {
    ui.gToast = { msg: msg, undo: !!undo };
    clearTimeout(ui.gToastT);
    ui.gToastT = setTimeout(function () { ui.gToast = null; if (cur.name === 'grocery') { rerender(); } }, undo ? 8000 : 2500);
  }

  function gSnap() { var g = gState(); ui.gUndo = JSON.stringify({ ticked: g.ticked, gone: g.gone, manual: g.manual }); }

  function gPrune(g) {
    ['ticked', 'gone'].forEach(function (k) {
      var ks = Object.keys(g[k]).sort();
      while (ks.length > 6) { delete g[k][ks.shift()]; }
    });
  }

  function gSheet(m) {
    var g = gState();
    var secs = gSections(g);
    function opts(sel) { return secs.map(function (s) { return '<option' + (s === sel ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join(''); }
    if (m.kind === 'gadd') {
      var last = secs.indexOf(ui.gLastSec) >= 0 ? ui.gLastSec : 'Pantry';
      return '<h2>Add to list</h2><div class="gform"><input id="ga" class="inp" placeholder="Amount" autocomplete="off"><input id="gn" class="inp" placeholder="Item, e.g. paper towels" autocomplete="off"></div>' +
        (m.err ? '<p class="gerr">Enter an item name first.</p>' : '') +
        '<label class="gl">Section<select id="gs" class="inp">' + opts(last) + '</select></label>' +
        '<button type="button" class="btn primary big" data-act="g-add-do">Add to list</button>' +
        '<button type="button" class="opt" data-act="g-new-open">New section<span>name it, then add items</span></button>' +
        '<button type="button" class="opt" data-act="g-clear-ticked">Clear ticked items<span>removes what you bought</span></button>' +
        '<button type="button" class="opt gdanger" data-act="g-clear-ask">Clear whole list<span>asks first, can undo</span></button>';
    }
    if (m.kind === 'gnew') {
      return '<h2>New section</h2><input id="gsn" class="inp" placeholder="Section name, e.g. Household" autocomplete="off">' + (m.err ? '<p class="gerr">' + esc(m.err) + '</p>' : '') +
        '<button type="button" class="btn primary big" data-act="g-new-do">Create section</button>';
    }
    if (m.kind === 'gclr') {
      return '<h2>Clear whole list?</h2><p class="note">This sets aside every item for the days that are on. Your own added items stay. Changing the plan brings items back. You can undo right after.</p>' +
        '<button type="button" class="btn primary big gdangerb" data-act="g-clear-all">Clear whole list</button>';
    }
    if (m.kind === 'gstap') {
      return '<h2>Staples</h2><p class="note">Items you always have. They are hidden from the list. One per line.</p><textarea id="gst" class="inp" rows="8">' + esc(g.staples.join('\n')) + '</textarea>' +
        '<button type="button" class="btn primary big" data-act="g-stap-save">Save staples</button>';
    }
    if (m.kind === 'gitem') {
      var x = groceryData().items.filter(function (i) { return i.key === m.key; })[0];
      if (!x) { return '<h2>Item</h2><p class="note">This item is no longer on the list.</p>'; }
      var h = '<h2>' + esc((x.qty ? x.qty + ' ' : '') + x.name) + '</h2>';
      if (x.src.length) { h += '<div class="gsrcs"><b>Needed for</b>' + x.src.map(function (s) { return '<a href="#/recipe/' + esc(s.id) + '">' + esc(s.title) + '<span>' + esc(s.day) + '</span></a>'; }).join('') + '</div>'; }
      h += '<label class="gl">Section<select id="gms" class="inp">' + opts(x.sec) + '</select></label><button type="button" class="btn big" data-act="g-move" data-key="' + esc(x.key) + '">Move to this section</button>';
      if (x.manual) { h += '<button type="button" class="btn big gdangerb" data-act="g-remove" data-key="' + esc(x.key) + '">Remove from list</button>'; }
      else { h += '<button type="button" class="btn big" data-act="g-hide" data-key="' + esc(x.key) + '">Not needed this week</button><button type="button" class="btn big" data-act="g-always" data-key="' + esc(x.key) + '">Always hide (staple)</button>'; }
      return h;
    }
    return '';
  }

  function groceryAct(act, el) {
    var g = gState();
    var d, w, key, i;
    if (act === 'g-day') { var k = el.getAttribute('data-k'); if (g.off[k]) { delete g.off[k]; } else { g.off[k] = 1; } save(); rerender(); return; }
    if (act === 'g-tick') {
      key = el.getAttribute('data-key');
      if (key.indexOf('m:') === 0) { g.manual.forEach(function (m) { if ('m:' + m.id === key) { m.t = m.t ? 0 : 1; } }); }
      else { w = gWeek().wk; if (!g.ticked[w]) { g.ticked[w] = {}; } if (g.ticked[w][key]) { delete g.ticked[w][key]; } else { g.ticked[w][key] = 1; } gPrune(g); }
      save(); rerender(); return;
    }
    if (act === 'g-item') { ui.modal = { kind: 'gitem', key: el.getAttribute('data-key') }; rerender(); return; }
    if (act === 'g-add-open') { ui.modal = { kind: 'gadd' }; rerender(); return; }
    if (act === 'g-new-open') { ui.modal = { kind: 'gnew' }; rerender(); var sn = document.getElementById('gsn'); if (sn) { sn.focus(); } return; }
    if (act === 'g-add-do') {
      var nm = (document.getElementById('gn').value || '').trim();
      if (!nm) { ui.modal = { kind: 'gadd', err: true }; rerender(); return; }
      var sec = document.getElementById('gs').value;
      g.manual.push({ id: Date.now().toString(36) + Math.floor(Math.random() * 1000), a: (document.getElementById('ga').value || '').trim(), n: nm, sec: sec, t: 0 });
      ui.gLastSec = sec; ui.modal = null; save(); rerender(); return;
    }
    if (act === 'g-new-do') {
      var sname = (document.getElementById('gsn').value || '').trim();
      if (!sname) { ui.modal = { kind: 'gnew', err: 'Enter a section name first.' }; rerender(); return; }
      var dup = gSections(g).some(function (s) { return s.toLowerCase() === sname.toLowerCase(); });
      if (dup) { ui.modal = { kind: 'gnew', err: 'That section already exists.' }; rerender(); return; }
      g.sections.push(sname); ui.gLastSec = sname; ui.modal = { kind: 'gadd' }; save(); rerender(); return;
    }
    if (act === 'g-clear-ticked') {
      gSnap(); d = groceryData(); w = d.w.wk;
      if (!g.gone[w] || g.gone[w].sig !== d.sig) { g.gone[w] = { sig: d.sig, keys: {} }; }
      d.items.forEach(function (x) { if (x.ticked && !x.manual) { g.gone[w].keys[x.key] = 1; if (g.ticked[w]) { delete g.ticked[w][x.key]; } } });
      g.manual = g.manual.filter(function (m) { return !m.t; });
      gPrune(g); ui.modal = null; save(); gToastSet('Ticked items cleared', true); rerender(); return;
    }
    if (act === 'g-clear-ask') { ui.modal = { kind: 'gclr' }; rerender(); return; }
    if (act === 'g-clear-all') {
      gSnap(); d = groceryData(); w = d.w.wk;
      g.gone[w] = { sig: d.sig, keys: {} };
      d.items.forEach(function (x) { if (!x.manual) { g.gone[w].keys[x.key] = 1; } });
      g.ticked[w] = {};
      gPrune(g); ui.modal = null; save(); gToastSet('List cleared', true); rerender(); return;
    }
    if (act === 'g-undo') {
      try { var u = JSON.parse(ui.gUndo); g.ticked = u.ticked; g.gone = u.gone; g.manual = u.manual; } catch (e) { /* ignore */ }
      ui.gToast = null; save(); rerender(); return;
    }
    if (act === 'g-move') {
      key = el.getAttribute('data-key'); var to = document.getElementById('gms').value;
      if (key.indexOf('m:') === 0) { g.manual.forEach(function (m) { if ('m:' + m.id === key) { m.sec = to; } }); } else { g.secMap[key] = to; }
      ui.modal = null; save(); rerender(); return;
    }
    if (act === 'g-hide') {
      key = el.getAttribute('data-key'); d = groceryData(); w = d.w.wk;
      if (!g.gone[w] || g.gone[w].sig !== d.sig) { g.gone[w] = { sig: d.sig, keys: {} }; }
      g.gone[w].keys[key] = 1; ui.modal = null; save(); rerender(); return;
    }
    if (act === 'g-always') {
      key = el.getAttribute('data-key');
      if (g.staples.indexOf(key) < 0) { g.staples.push(key); }
      ui.modal = null; save(); rerender(); return;
    }
    if (act === 'g-remove') {
      key = el.getAttribute('data-key');
      g.manual = g.manual.filter(function (m) { return 'm:' + m.id !== key; });
      ui.modal = null; save(); rerender(); return;
    }
    if (act === 'g-stap-toggle') { ui.gStap = !ui.gStap; rerender(); return; }
    if (act === 'g-stap-edit') { ui.modal = { kind: 'gstap' }; rerender(); return; }
    if (act === 'g-stap-save') {
      g.staples = (document.getElementById('gst').value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      ui.modal = null; save(); rerender(); return;
    }
    if (act === 'g-share' || act === 'g-copy') {
      var text = gText();
      if (act === 'g-share' && navigator.share) {
        navigator.share({ title: 'Grocery list', text: text }).catch(function () { /* cancelled */ });
        return;
      }
      var done = function () { gToastSet('Copied to clipboard'); rerender(); };
      var fail = function () { gToastSet('Could not copy. Try Share.'); rerender(); };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fail); } else { fail(); } } catch (e2) { fail(); }
      return;
    }
  }

  /* ---------- timer ---------- */

  function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    if (m >= 60) { return Math.floor(m / 60) + ':' + pad(m % 60) + ':' + pad(s); }
    return m + ':' + pad(s);
  }

  function stepSecs() {
    var r = byId(cur.id);
    if (!r) { return 0; }
    var st = cookSteps(r)[ui.step];
    if (!st) { return 0; }
    return st.ts[ui.tpick[ui.step] || 0] || 0;
  }

  function timerLeft() {
    if (!ui.timer || ui.timer.step !== ui.step) { return stepSecs(); }
    if (ui.timer.running) { return (ui.timer.end - Date.now()) / 1000; }
    return ui.timer.left;
  }

  function stopTick() {
    if (ui.tick) { clearInterval(ui.tick); ui.tick = null; }
  }

  function resetTimer() {
    stopTick();
    ui.timer = null;
  }

  function beep() {
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      var c = new C();
      for (var i = 0; i < 3; i++) {
        var o = c.createOscillator();
        var g = c.createGain();
        o.frequency.value = 880;
        o.connect(g);
        g.connect(c.destination);
        g.gain.setValueAtTime(0.2, c.currentTime + i * 0.4);
        g.gain.setValueAtTime(0, c.currentTime + i * 0.4 + 0.25);
        o.start(c.currentTime + i * 0.4);
        o.stop(c.currentTime + i * 0.4 + 0.3);
      }
    } catch (e) { /* ignore */ }
    try { if (navigator.vibrate) { navigator.vibrate([300, 150, 300]); } } catch (e2) { /* ignore */ }
  }

  function paintTimer() {
    var el = document.getElementById('tm');
    var btn = document.getElementById('tstart');
    if (!el) { return; }
    var left = timerLeft();
    el.textContent = fmtClock(left);
    var running = ui.timer && ui.timer.step === ui.step && ui.timer.running;
    el.className = 't' + (left <= 0 && ui.timer && ui.timer.step === ui.step ? ' done' : '');
    var started = ui.timer && ui.timer.step === ui.step && ui.timer.started;
    if (btn) { btn.innerHTML = running ? CIC.pause : CIC.play; btn.setAttribute('aria-label', running ? 'Pause timer' : (left <= 0 ? 'Start again' : (started ? 'Resume timer' : 'Start timer'))); }
  }

  function tickFn() {
    if (!ui.timer || !ui.timer.running) { stopTick(); return; }
    if (ui.timer.end - Date.now() <= 0) {
      ui.timer.running = false;
      ui.timer.left = 0;
      stopTick();
      beep();
    }
    paintTimer();
  }

  function timerToggle() {
    var left = timerLeft();
    if (ui.timer && ui.timer.step === ui.step && ui.timer.running) {
      ui.timer.left = (ui.timer.end - Date.now()) / 1000;
      ui.timer.running = false;
      stopTick();
    } else {
      if (left <= 0) { left = stepSecs(); }
      ui.timer = { step: ui.step, running: true, started: true, left: left, end: Date.now() + left * 1000 };
      stopTick();
      ui.tick = setInterval(tickFn, 250);
    }
    paintTimer();
  }

  function timerAdd() {
    var left = timerLeft() + 60;
    if (ui.timer && ui.timer.step === ui.step && ui.timer.running) {
      ui.timer.end = Date.now() + left * 1000;
    } else {
      var wasStarted = ui.timer && ui.timer.step === ui.step && ui.timer.started;
      ui.timer = { step: ui.step, running: false, started: !!wasStarted, left: left, end: 0 };
    }
    paintTimer();
  }

  /* ---------- wake lock (the Family Hub app already keeps the screen on; this helps in other browsers) ---------- */

  function wakeOn() {
    try {
      if (navigator.wakeLock && !wakeLock) {
        navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () { /* ignore */ });
      }
    } catch (e) { /* ignore */ }
  }

  function wakeOff() {
    try { if (wakeLock) { wakeLock.release(); wakeLock = null; } } catch (e) { wakeLock = null; }
  }

  /* ---------- router ---------- */

  var cur = { name: 'library', id: null };

  function route() {
    var h = location.hash;
    if (/access_token=|error_description=|[?&]code=/.test(h)) { h = '#/'; }
    var p = h.replace(/^#\/?/, '').split('/');
    return { name: p[0] || 'library', id: p[1] || null };
  }

  function view(nr) {
    var r = nr.id ? byId(nr.id) : null;
    if (nr.name === 'recipe' && r) { return recipeView(r); }
    if (nr.name === 'cook' && r) { return cookView(r); }
    if (nr.name === 'edit' && r) { return editView(r); }
    if (nr.name === 'settings') { return settingsView(); }
    if (nr.name === 'bulk') { return bulkView(); }
    if (nr.name === 'tag') { return tagView(); }
    if (nr.name === 'nutri') { return nutriBatchView(); }
    if (nr.name === 'shared') { return sharedView(); }
    if (nr.name === 'profile') { return profileView(); }
    if (nr.name === 'plan') { return planView(); }
    if (nr.name === 'grocery') { return groceryView(); }
    if (nr.name === 'import') { return importView(); }
    return libraryView();
  }

  function render() {
    var nr = route();
    if (nr.name !== 'cook') { resetTimer(); wakeOff(); }
    if (nr.name !== cur.name || nr.id !== cur.id) { ui.shDay = null; ui.shMsg = ''; ui.confirmDel = null; ui.confirmCfg = null; ui.modal = null; ui.pick = null; }
    if (nr.name === 'cook' && (cur.name !== 'cook' || cur.id !== nr.id)) { ui.step = 0; ui.tpick = {}; resetTimer(); }
    if (nr.name !== 'edit' && ui.editId) { ui.draft = null; ui.editId = null; }
    if (nr.name === 'edit') {
      var er = byId(nr.id);
      if (er && ui.editId !== nr.id) { ui.draft = draftFrom(er); ui.editId = nr.id; ui.reaiUndo = null; ui.reaiMsg = ""; ui.reorder = false; ui.sreorder = false; ui.focusRow = null; }
    }
    cur = nr;
    document.getElementById('app').innerHTML = view(nr);
    if (nr.name === 'cook' && byId(nr.id)) { wakeOn(); paintTimer(); }
    window.scrollTo(0, 0);
    afterStepsRender();
    fitCook();
    gNavH();
  }

  function rerender() {
    var y = window.pageYOffset;
    document.getElementById('app').innerHTML = view(cur);
    if (cur.name === 'cook' && byId(cur.id)) { paintTimer(); }
    window.scrollTo(0, y);
    afterStepsRender();
    fitCook();
    gNavH();
  }

  /* ---------- drafts (import review and edit) ---------- */

  function rowFromIng(i) {
    return { qty: ((i.q != null ? fmtQty(i.q) : '') + ' ' + (i.u || '')).trim(), name: i.n, missing: !i.found };
  }

  function startDraft(text) {
    ui.reorder = false; ui.sreorder = false;
    ui.focusRow = null;
    ui.draft = textDraft(text);
  }

  function textDraft(text) {
    var p = parseText(text);
    return {
      original: text, title: p.title, servings: p.servings, cook: p.minutes || '', cat: [], cuisine: '', tags: '',
      ingr: p.ing.map(function (i) { return i.h != null ? { h: i.h } : rowFromIng(i); }),
      steps: unglueSteps(p.steps).join('\n')
    };
  }

  function startLinkDraft(rec, source) {
    ui.reorder = false; ui.sreorder = false;
    ui.focusRow = null;
    ui.draft = linkDraft(rec, source, (ui.draft && ui.draft.cat) || []);
  }

  function linkDraft(rec, source, cats) {
    var ing = (rec.ingredients || []).map(function (l) {
      var pl = parseIngredientLine(l);
      return pl.n ? rowFromIng(pl) : { qty: '', name: l, missing: true };
    });
    var img = String(rec.image || '').replace(/^http:\/\//i, 'https://');
    if (!/^https:\/\//i.test(img)) { img = ''; }
    var orig = 'Imported from ' + source + '\n\n' + (rec.title || '') + '\n\nIngredients\n' + (rec.ingredients || []).join('\n') + '\n\nInstructions\n' + (rec.steps || []).join('\n');
    var known = [];
    (rec.category || []).concat(rec.cuisine ? [] : []).forEach(function (c) {
      db.config.cats.forEach(function (k) { if (k.toLowerCase() === String(c).toLowerCase() && known.indexOf(k) < 0) { known.push(k); } });
    });
    return {
      original: orig, title: rec.title || '', servings: rec.servings || 4, cook: rec.minutes || '', cat: known.length ? known : cats, cuisine: rec.cuisine || '', tags: '',
      ingr: ing, steps: unglueSteps(rec.steps || []).join('\n'), src: source, img: img
    };
  }

  function draftFrom(r) {
    return {
      original: r.original || '', title: r.title, servings: r.servings, cook: (r.prep || 0) + (r.cook || 0) || '',
      cat: (r.cat || []).slice(), cuisine: r.cuisine || '', tags: (r.tags || []).join(', '),
      ingr: r.ingredients.map(function (i) { return i.h != null ? { h: i.h } : { qty: amount(i, 1), name: i.n, missing: false }; }),
      steps: r.steps.map(function (s) { return s.h != null ? '# ' + s.h : s.t; }).join('\n')
    };
  }

  function fieldsFromDraft(d) {
    var ingredients = [];
    d.ingr.forEach(function (i) {
      if (i.h != null) { if (i.h.trim()) { ingredients.push({ h: i.h.trim() }); } return; }
      if (!i.name.trim()) { return; }
      var p = parseQtyUnit(i.qty);
      ingredients.push({ q: p.q, u: p.u, n: i.name.trim() });
    });
    var steps = [];
    d.steps.split('\n').forEach(function (l) {
      l = l.trim();
      if (!l) { return; }
      if (l.charAt(0) === '#') { var h = l.replace(/^#+\s*/, ''); if (h) { steps.push({ h: h }); } return; }
      var ts = timerList(l);
      steps.push({ t: l, s: ts[0] || 0, ts: ts });
    });
    var sv = parseInt(d.servings, 10);
    return {
      title: d.title.trim(), servings: sv > 0 ? sv : 4, prep: 0, cook: parseInt(d.cook, 10) || 0,
      cat: d.cat.slice(), cuisine: d.cuisine.trim(),
      tags: d.tags.split(',').map(function (t) { return t.trim(); }).filter(Boolean),
      ingredients: ingredients, steps: steps
    };
  }

  function saveDraft() {
    var d = ui.draft;
    if (!d || !d.title.trim()) { return false; }
    var fields = fieldsFromDraft(d);
    if (fields.cuisine && db.config.cuisines.map(function (c) { return c.toLowerCase(); }).indexOf(fields.cuisine.toLowerCase()) < 0) { db.config.cuisines.push(fields.cuisine); }
    var id;
    if (ui.editId) {
      var r = byId(ui.editId);
      if (!r) { return false; }
      Object.keys(fields).forEach(function (k) { r[k] = fields[k]; });
      r.sample = false;
      id = r.id;
    } else {
      fields.id = 'r' + Date.now();
      fields.original = d.original;
      if (d.src) { fields.src = d.src; }
      if (d.img) { fields.img = d.img; }
      db.recipes.unshift(fields);
      id = fields.id;
    }
    save();
    var pickBlob = (!ui.editId && d.shots && d.pick != null && shotUi.list[d.pick]) ? shotUi.list[d.pick].blob : null;
    if (d.shots && !ui.editId) { shotClear(); }
    ui.draft = null;
    ui.editId = null;
    ui.importText = '';
    ui.servings[id] = null;
    location.hash = '#/recipe/' + id;
    if (pickBlob) { setPhoto(id, pickBlob); }
    return true;
  }

  /* ---------- bulk import (one time, from a Google Keep export) ---------- */

  var BULK_KEY = 'recipeapp.bulk';
  var GENERIC_TITLE = /^(recipes?|ingredients?|instructions?|directions?|method|notes?|untitled)$/i;
  var bulk = loadBulk();
  var bulkUi = { run: false, stop: false, msg: '', now: '' };

  function loadBulk() {
    var b = null;
    try { b = JSON.parse(localStorage.getItem(BULK_KEY)); } catch (e) { b = null; }
    if (!b || !b.items || !b.done) { b = { items: [], done: {} }; }
    return b;
  }

  function saveBulk() {
    try { localStorage.setItem(BULK_KEY, JSON.stringify(bulk)); } catch (e) { /* ignore */ }
  }

  function bulkKey(u) {
    return String(u || '').toLowerCase().replace(/#.*$/, '').replace(/[?&]utm_[^&]*/g, '').replace(/\/+$/, '');
  }

  function bulkLoad(text) {
    var j = null;
    try { j = JSON.parse(text); } catch (e) { j = null; }
    if (!j || !Array.isArray(j.items) || !j.items.length) { bulkUi.msg = 'That file is not a bulk import file.'; return; }
    bulk = { items: [], done: {} };
    j.items.slice(0, 3000).forEach(function (it) {
      if (!it || typeof it !== 'object') { return; }
      var o = { title: String(it.title || '').slice(0, 160), url: /^https?:\/\//i.test(it.url || '') ? String(it.url).slice(0, 600) : '' };
      if (it.text) { o.text = String(it.text).slice(0, 20000); }
      if (it.skip) { o.skip = String(it.skip).slice(0, 40); }
      bulk.items.push(o);
    });
    bulkUi.msg = '';
    saveBulk();
  }

  function bulkCounts() {
    var c = { total: bulk.items.length, skip: 0, ok: 0, fail: 0, dup: 0, left: 0 };
    bulk.items.forEach(function (it, i) {
      var d = bulk.done[i];
      if (it.skip) { c.skip++; return; }
      if (!d) { c.left++; } else if (d.s === 'ok') { c.ok++; } else if (d.s === 'dup') { c.dup++; } else { c.fail++; }
    });
    return c;
  }

  function bulkNext() {
    for (var i = 0; i < bulk.items.length; i++) {
      if (!bulk.items[i].skip && !bulk.done[i]) { return i; }
    }
    return -1;
  }

  function bulkFromText(item) {
    var d = textDraft(item.text);
    if (!d.ingr.some(function (r) { return r.h == null; })) { return null; }
    if (!d.title.trim() || GENERIC_TITLE.test(d.title.trim())) { d.title = item.title || 'Untitled recipe'; }
    if (item.url) { d.src = item.url; }
    return d;
  }

  // Resolves to { ok, draft } or { ok: false, why, auth }. Never rejects.
  function bulkFetch(item) {
    function fallback(why) {
      if (item.text) {
        var d = bulkFromText(item);
        if (d) { return { ok: true, draft: d }; }
      }
      return { ok: false, why: why };
    }
    if (!item.url) { return Promise.resolve(fallback('Could not find ingredients in the note.')); }
    return sb.functions.invoke(NUTRI_FN, { body: { url: item.url } }).then(function (res) {
      if (res.error || !res.data || !res.data.recipe) {
        return fnError(res.error).then(function (m) {
          if (/not signed in/i.test(m)) { return { ok: false, why: m, auth: true }; }
          return fallback(m);
        });
      }
      var rec = res.data.recipe;
      if (!rec.ingredients || !rec.ingredients.length) { return fallback('No ingredients found on that page.'); }
      if (!rec.steps || !rec.steps.length) { return fallback('No steps found on that page.'); }
      var d2 = linkDraft(rec, res.data.source || item.url, []);
      if (!d2.title.trim()) { d2.title = item.title; }
      return { ok: true, draft: d2 };
    }, function (e) { return fallback(failMsg(e)); });
  }

  function bulkAdd(item, d, i) {
    var f = fieldsFromDraft(d);
    if (!f.title) { f.title = item.title || 'Untitled'; }
    if (f.cuisine && db.config.cuisines.map(function (c) { return c.toLowerCase(); }).indexOf(f.cuisine.toLowerCase()) < 0) { db.config.cuisines.push(f.cuisine); }
    if (f.tags.indexOf('Keep import') < 0) { f.tags.push('Keep import'); }
    f.id = 'r' + Date.now() + '-' + i;
    f.original = d.original;
    if (d.src) { f.src = d.src; }
    if (d.img) { f.img = d.img; }
    db.recipes.unshift(f);
    return f.id;
  }

  function bulkRun(limit) {
    if (bulkUi.run) { return; }
    if (!sb || !cloud.user) { bulkUi.msg = 'Sign in under Settings first. The import reads pages through your account.'; rerender(); return; }
    bulkUi.run = true; bulkUi.stop = false; bulkUi.msg = '';
    var have = {};
    db.recipes.forEach(function (r) { if (r.src) { have[bulkKey(r.src)] = 1; } });
    var count = 0;
    var streak = 0;
    function finish() {
      bulkUi.run = false; bulkUi.now = '';
      persist(); cloudChanged(); rerender();
    }
    function next() {
      if (bulkUi.stop || (limit && count >= limit)) { finish(); return; }
      var i = bulkNext();
      if (i < 0) { finish(); return; }
      var item = bulk.items[i];
      if (item.url && have[bulkKey(item.url)]) { bulk.done[i] = { s: 'dup' }; saveBulk(); setTimeout(next, 0); return; }
      count++;
      bulkUi.now = item.title || item.url;
      rerender();
      bulkFetch(item).then(function (r) {
        if (r.ok) {
          bulk.done[i] = { s: 'ok', id: bulkAdd(item, r.draft, i) };
          if (item.url) { have[bulkKey(item.url)] = 1; }
          streak = 0;
        } else {
          bulk.done[i] = { s: 'fail', why: String(r.why || 'Failed').slice(0, 200) };
          streak++;
          if (r.auth) { bulkUi.msg = 'You are signed out. Sign in under Settings, then continue.'; bulkUi.stop = true; delete bulk.done[i]; count--; }
        }
        saveBulk(); persist();
        if (streak >= 8) { bulkUi.msg = 'Stopped after 8 failures in a row. Check your connection or the Supabase function, then continue.'; finish(); return; }
        setTimeout(next, 400);
      });
    }
    next();
  }

  // Imported recipes that probably need a human look: no real name, no steps, or a very long "ingredient" line.
  function bulkAttention() {
    var out = [];
    db.recipes.forEach(function (r) {
      if ((r.tags || []).indexOf('Keep import') < 0) { return; }
      var why = [];
      if (!r.title || GENERIC_TITLE.test(String(r.title).trim()) || /^untitled recipe/i.test(r.title)) { why.push('needs a name'); }
      if (!r.steps || !r.steps.length) { why.push('no steps'); }
      if ((r.ingredients || []).some(function (i) { return i.n && i.n.length > 140; })) { why.push('very long ingredient line'); }
      if (why.length) { out.push({ id: r.id, title: r.title || '(no name)', why: why.join(', ') }); }
    });
    return out;
  }

  function bulkAttentionPanel() {
    var rows = bulkAttention();
    if (!rows.length) { return ''; }
    return '<div class="panel"><h2>Needs attention (' + rows.length + ')</h2><p class="note">Imported recipes that probably need a fix. Open one and use Edit recipe.</p><ul class="blist">' + rows.map(function (r) {
      return '<li><a href="#/recipe/' + esc(r.id) + '">' + esc(r.title) + '</a><span class="note"> ' + esc(r.why) + '</span></li>';
    }).join('') + '</ul></div>';
  }

  function bulkList(title, rows) {
    if (!rows.length) { return ''; }
    return '<div class="panel"><h2>' + esc(title) + ' (' + rows.length + ')</h2><ul class="blist">' + rows.map(function (r) {
      return '<li><span>' + esc(r.title || r.url) + '</span>' + (r.url ? ' <a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">open link</a>' : '') + (r.why ? '<span class="note"> ' + esc(r.why) + '</span>' : '') + '</li>';
    }).join('') + '</ul></div>';
  }

  function bulkView() {
    var h = '<div class="top"><h1>Bulk import</h1></div><div class="cfgwrap">';
    var n = bulk.items.length;
    if (bulkUi.msg) { h += '<p class="note warn">' + esc(bulkUi.msg) + '</p>'; }
    if (!n) {
      h += '<div class="panel"><h2>One-time import from Google Keep</h2>' +
        '<p class="note">Choose the file <b>keep-recipes.json</b>. The app reads each recipe link through your account and saves the recipe with the tag <b>Keep import</b>. Keep this page open while it runs. Nothing is lost if you close it. It continues where it stopped.</p>' +
        '<input type="file" accept=".json,application/json" data-bulk="1"></div>' + bulkAttentionPanel() + '</div>';
      return shell('settings', h);
    }
    var c = bulkCounts();
    h += '<div class="panel"><h2>' + (bulkUi.run ? 'Importing...' : 'Ready') + '</h2>' +
      '<p class="note">' + c.ok + ' imported · ' + c.left + ' left · ' + c.fail + ' failed · ' + c.skip + ' skipped' + (c.dup ? ' · ' + c.dup + ' already in your library' : '') + '</p>' +
      (bulkUi.run ? '<p class="note">Now: ' + esc(bulkUi.now) + '</p>' : '') +
      '<div class="photobar">' +
      (bulkUi.run ? '<button class="btn" data-act="bulk-stop">Stop</button>' :
        (c.left ? '<button class="btn" data-act="bulk-test">Import next 20</button><button class="btn" data-act="bulk-all">Import all remaining</button>' : '') +
        (c.fail ? '<button class="btn" data-act="bulk-retry">Retry failed</button>' : '') +
        '<button class="btn" data-act="bulk-clear">Clear import data</button>') +
      '</div></div>';
    var fails = [];
    var skips = [];
    bulk.items.forEach(function (it, i) {
      var d = bulk.done[i];
      if (it.skip) { skips.push({ title: it.title, url: it.url, why: it.skip }); }
      else if (d && d.s === 'fail') { fails.push({ title: it.title, url: it.url, why: d.why }); }
    });
    h += bulkAttentionPanel() + bulkList('Failed', fails) + bulkList('Skipped', skips) + '</div>';
    return shell('settings', h);
  }


  /* ---------- Type tagger (imports) ---------- */

  var tg = { filter: 'new', sel: {}, open: {}, skip: {}, off: 0 };

  function tgGuess(r) {
    var ing = (r.ingredients || []).map(function (i) { return i.n || ''; }).join(' ');
    var t = String(r.title || '').toLowerCase();
    var all = t + ' ' + ing.toLowerCase();
    var meat = /chicken|beef|pork|salmon|shrimp|fish|steak|turkey|lamb|sausage|bacon|tuna|cod|tilapia|ham\b|tofu|meatball|ground beef|brisket|ribs?\b/.test(all);
    var out = [];
    function add(c) { if (db.config.cats.indexOf(c) >= 0 && out.indexOf(c) < 0) { out.push(c); } }
    if (/smoothie|cocktail|lemonade|margarita|latte|punch|sangria|milkshake|\btea\b|cider|mocktail/.test(t)) { add('Drink'); }
    if (/pancake|waffle|oatmeal|omelet|frittata|granola|breakfast|french toast|scramble|hash brown|overnight oats|crepe|quiche|shakshuka/.test(t)) { add('Breakfast'); }
    if (/muffin|scone|biscuit|bread|loaf|bagel|focaccia|roll\b|rolls\b|cookie|brownie|(?:^|[^n])cake|pie\b|cobbler|galette|cinnamon/.test(t) && !meat) { add('Baking'); }
    if (/muffin|scone|pancake|waffle|bagel/.test(t)) { add('Breakfast'); }
    if (/(?:^|[^n])cake|cookie|brownie|ice cream|pudding|cobbler|cheesecake|fudge|truffle|mousse|crisp\b|tart\b|pie\b|dessert|sorbet|custard|bars\b|candy|frosting/.test(t)) { add('Dessert'); }
    if (/\bdip\b|hummus|guacamole|salsa|bruschetta|wings|deviled|stuffed mushroom|skewer|appetizer|nachos|spring roll/.test(t)) { add('Appetizer'); }
    if (/trail mix|energy bite|popcorn|snack|granola bar|roasted chickpea/.test(t)) { add('Snack'); }
    if (/sandwich|wrap\b|panini|burger|quesadilla|taco|ramen|grilled cheese|sub\b|bowl\b/.test(t)) { add('Lunch'); }
    if (/soup|salad|chowder|bisque/.test(t)) { add('Lunch'); if (/chowder|stew|bisque|chili/.test(t) || meat) { add('Dinner'); } }
    if (/slaw|mashed|pilaf|roasted (potato|vegetable|carrot|broccoli|asparagus)|side\b|green beans|cornbread|stuffing/.test(t) && !meat) { add('Side'); }
    if (!out.length) {
      if (meat || /pasta|gnocchi|lasagna|curry|casserole|chili|stew|roast|noodle|risotto|enchilada|pizza|stir.?fry|bake\b|skillet|tikka|fajita|spaghetti|mac and cheese|pot pie/.test(t)) { add('Dinner'); }
      else if (/flour/.test(all) && /sugar/.test(all)) { add('Baking'); }
    }
    if (!out.length) { add('Dinner'); }
    return out;
  }

  function tgImports() {
    return db.recipes.filter(function (r) { return (r.tags || []).indexOf('Keep import') >= 0; });
  }

  function tgList() {
    var imp = tgImports();
    if (tg.filter === 'all') { return imp.slice(tg.off, tg.off + 10); }
    var un = imp.filter(function (r) { return !(r.cat && r.cat.length) && !tg.skip[r.id]; });
    if (tg.filter === 'guess') { un = un.filter(function (r) { return tgGuess(r).indexOf('Dinner') >= 0; }); }
    return un.slice(0, 10);
  }

  function tgCard(r) {
    if (!tg.sel[r.id]) { tg.sel[r.id] = (r.cat && r.cat.length) ? r.cat.slice() : tgGuess(r); tg.sel['g:' + r.id] = (r.cat && r.cat.length) ? [] : tgGuess(r); }
    var sel = tg.sel[r.id];
    var guess = tg.sel['g:' + r.id] || [];
    var cats = db.config.cats;
    var vis = tg.open[r.id] ? cats : cats.slice(0, 5).concat(cats.slice(5).filter(function (c) { return sel.indexOf(c) >= 0; }));
    var hidden = cats.length - vis.length;
    var hint = (r.ingredients || []).filter(function (i) { return i.n; }).slice(0, 4).map(function (i) { return i.n; }).join(', ');
    var chips = vis.map(function (c) {
      var on = sel.indexOf(c) >= 0;
      var g = on && guess.indexOf(c) >= 0;
      return '<button type="button" class="tgc' + (on ? ' on' : '') + (g ? ' g' : '') + '" data-act="tg-chip" data-id="' + esc(r.id) + '" data-v="' + esc(c) + '" aria-pressed="' + on + '">' + esc(c) + '</button>';
    }).join('');
    if (hidden > 0) { chips += '<button type="button" class="tgc more" data-act="tg-more" data-id="' + esc(r.id) + '">+' + hidden + '</button>'; }
    else if (tg.open[r.id] && cats.length > 5) { chips += '<button type="button" class="tgc more" data-act="tg-more" data-id="' + esc(r.id) + '">Less</button>'; }
    return '<div class="tgcard"><a class="tgt" href="#/recipe/' + esc(r.id) + '">' + esc(r.title || '(no name)') + '</a><div class="tgs">' + esc(hint) + '</div><div class="tgch">' + chips + '</div></div>';
  }

  function tagView() {
    var imp = tgImports();
    var done = imp.filter(function (r) { return r.cat && r.cat.length; }).length;
    var list = tgList();
    var cards = list.map(tgCard);
    var ready = list.filter(function (r) { return (tg.sel[r.id] || []).length; }).length;
    var flt = [['new', 'Not tagged'], ['guess', 'Guessed dinner'], ['all', 'All imports']].map(function (f) {
      return '<button type="button" class="tgf' + (tg.filter === f[0] ? ' on' : '') + '" data-act="tg-filter" data-v="' + f[0] + '">' + f[1] + '</button>';
    }).join('');
    var pct = imp.length ? Math.round(done * 100 / imp.length) : 0;
    var h = '<div class="gtop"><a class="btn" href="#/settings" aria-label="Back to settings">' + CIC.back + '</a><div class="gttl"><h1>Tag recipes</h1><span>' + done + ' done · ' + (imp.length - done) + ' left</span></div></div>' +
      '<div class="tgprog"><i style="width:' + pct + '%"></i></div><div class="tgflt">' + flt + '</div>';
    if (!imp.length) { h += '<p class="note">No imported recipes yet.</p>'; }
    else if (!list.length) { h += '<p class="note">' + (tg.filter === 'all' ? 'End of the list.' : 'Nothing left here. Try another filter.') + '</p>'; }
    else {
      h += '<p class="note tgleg">Dashed outline is my guess. Tap to change. Open a title to see the full recipe.</p>' + cards.join('') +
        '<div class="gbar"><button type="button" class="btn primary" data-act="tg-ok"' + (ready ? '' : ' disabled') + '>Confirm these ' + ready + '</button><button type="button" class="btn" data-act="tg-skip">Skip</button></div>';
    }
    return shell('settings', '<div class="tgwrap">' + h + '</div>');
  }

  function tagAct(act, el) {
    var id = el.getAttribute('data-id');
    var v = el.getAttribute('data-v');
    var i;
    if (act === 'tg-filter') { tg.filter = v; tg.off = 0; rerender(); return; }
    if (act === 'tg-more') { tg.open[id] = !tg.open[id]; rerender(); return; }
    if (act === 'tg-chip') {
      var a = tg.sel[id] || [];
      i = a.indexOf(v);
      if (i >= 0) { a.splice(i, 1); } else { a.push(v); }
      tg.sel[id] = a; rerender(); return;
    }
    var list = tgList();
    if (act === 'tg-ok') {
      list.forEach(function (r) {
        var a2 = tg.sel[r.id] || [];
        if (a2.length) { r.cat = db.config.cats.filter(function (c) { return a2.indexOf(c) >= 0; }); } else { tg.skip[r.id] = 1; }
      });
      save();
    } else { list.forEach(function (r) { tg.skip[r.id] = 1; }); }
    if (tg.filter === 'all') { tg.off += 10; }
    rerender(); window.scrollTo(0, 0);
  }


  /* ---------- Nutrition batch (imports) ---------- */

  var NB_GAP = 1500;
  var nb = { run: false, stop: false, now: '', msg: '', done: 0, secs: 0, calls: 0, flagNew: 0 };

  function nbNames(r) {
    var names = [];
    var seen = {};
    (r.ingredients || []).forEach(function (ing) {
      if (ing.h != null) { return; }
      var k = nkey(ing.n);
      if (!k || ing.q == null || seen[k] || (r.nm && r.nm[k])) { return; }
      seen[k] = true;
      names.push(ing.n);
    });
    return names;
  }

  function nbTodo() {
    return db.recipes.filter(function (r) { return (r.tags || []).indexOf('Keep import') >= 0 && nbNames(r).length; });
  }

  function nbFlagged() {
    var out = [];
    db.recipes.forEach(function (r) {
      if ((r.tags || []).indexOf('Keep import') < 0 || !r.nm) { return; }
      var n = 0;
      Object.keys(r.nm).forEach(function (k) { var m = r.nm[k]; if (m && m.flagged && !m.ok && !m.skip) { n++; } });
      if (n) { out.push({ id: r.id, title: r.title || '(no name)', n: n }); }
    });
    return out;
  }

  function nbRun(limit) {
    if (!sb || !cloud.user) { nb.msg = 'Sign in under Settings first. Nutrition looks foods up through your account.'; rerender(); return; }
    nb.run = true; nb.stop = false; nb.msg = ''; nb.done = 0; nb.secs = 0; nb.calls = 0;
    var queue = nbTodo();
    if (limit) { queue = queue.slice(0, limit); }
    var i = 0;
    function finish(msg) { nb.run = false; nb.now = ''; if (msg) { nb.msg = msg; } save(); if (cur.name === 'nutri') { rerender(); } }
    function next() {
      if (nb.stop) { finish('Stopped. ' + nb.done + ' recipes done this run.'); return; }
      if (i >= queue.length) { finish('Finished. ' + nb.done + ' recipes done this run.'); return; }
      var r = queue[i++];
      var names = nbNames(r);
      if (!names.length) { next(); return; }
      nb.now = r.title || '(no name)';
      if (cur.name === 'nutri') { rerender(); }
      var t0 = Date.now();
      sb.functions.invoke(NUTRI_FN, { body: { names: names } }).then(function (res) {
        if (res.error) {
          return fnError(res.error).then(function (t) { finish('Paused on "' + (r.title || '') + '": ' + t + (/[.!?]$/.test(t) ? '' : '.') + ' Wait a few minutes, then run again. It picks up where it stopped.'); });
        }
        if (!r.nm) { r.nm = {}; }
        (res.data.results || []).forEach(function (m) {
          r.nm[nkey(m.name)] = {
            food: m.chosen ? compactFood(m.chosen, true) : null,
            alts: (m.alts || []).map(function (a) { return compactFood(a, false); }),
            flagged: !!m.flagged, ok: false, skip: false
          };
        });
        nb.done++; nb.calls++; nb.secs += (Date.now() - t0) / 1000;
        save();
        if (cur.name === 'nutri') { rerender(); }
        setTimeout(next, NB_GAP);
      }, function () { finish('Paused: could not reach the nutrition service. Run again to continue.'); });
    }
    next();
  }

  /* ---------- fill in saturated fat for foods matched before it was tracked ---------- */
  var sf = { run: false, msg: '', done: 0, total: 0 };
  function sfFoods(cb) {
    db.recipes.forEach(function (r) {
      Object.keys(r.nm || {}).forEach(function (k) {
        var m = r.nm[k];
        [m.food].concat(m.alts || []).forEach(function (f) { if (f && f.per100g && f.per100g.satfat === undefined) { cb(f); } });
      });
    });
  }
  function sfNeed() {
    var ids = {};
    sfFoods(function (f) { ids[f.fdcId] = 1; });
    return Object.keys(ids).map(Number);
  }
  function sfRun() {
    if (sf.run) { return; }
    if (!sb || !cloud.user) { sf.msg = 'Sign in under Settings first.'; rerender(); return; }
    var ids = sfNeed();
    sf.run = true; sf.msg = ''; sf.done = 0; sf.total = ids.length; rerender();
    var chunks = [];
    for (var i = 0; i < ids.length; i += 20) { chunks.push(ids.slice(i, i + 20)); }
    var n = 0;
    function next() {
      if (n >= chunks.length) { sf.run = false; sf.msg = sfNeed().length ? sfNeed().length + ' foods could not be filled in. They stay as they are.' : 'Done. Saturated fat is filled in.'; rerender(); return; }
      var part = chunks[n++];
      sb.functions.invoke(NUTRI_FN, { body: { fdcIds: part } }).then(function (res) {
        if (res.error || !res.data) {
          return fnError(res.error).then(function (msg) { sf.run = false; sf.msg = 'Paused: ' + msg + (/\.$/.test(msg) ? '' : '.') + ' Tap again to continue.'; rerender(); });
        }
        var got = {};
        (res.data.foods || []).forEach(function (f) { if (f && f.per100g) { got[f.fdcId] = f.per100g.satfat == null ? null : f.per100g.satfat; } });
        part.forEach(function (id) { if (got[id] === undefined) { got[id] = undefined; } });
        sfFoods(function (f) { if (got[f.fdcId] !== undefined) { f.per100g.satfat = got[f.fdcId]; } });
        sf.done += part.length; save(); rerender();
        setTimeout(next, 600);
      });
    }
    next();
  }

  function nutriBatchView() {
    var todo = nbTodo().length;
    var imp = db.recipes.filter(function (r) { return (r.tags || []).indexOf('Keep import') >= 0; }).length;
    var fl = nbFlagged();
    var h = '<div class="gtop"><a class="btn" href="#/settings" aria-label="Back to settings">' + CIC.back + '</a><div class="gttl"><h1>Nutrition batch</h1><span>' + (imp - todo) + ' of ' + imp + ' imports matched</span></div></div>';
    h += '<div class="panel"><p class="note">' + todo + ' recipes still need matching. This looks each ingredient up in USDA and saves the best match. Matches the app is unsure about are listed below for you to check.</p>' +
      (nb.run ? '<p class="note">Now: ' + esc(nb.now) + '<br>' + nb.done + ' done this run' + (nb.calls ? ' · about ' + (nb.secs / nb.calls).toFixed(1) + ' s per recipe' : '') + '</p>' : '') +
      (nb.msg ? '<p class="note warn">' + esc(nb.msg) + '</p>' : '') +
      '<div class="photobar">' + (nb.run ? '<button class="btn" data-act="nb-stop">Stop</button>' :
        (todo ? '<button class="btn" data-act="nb-test">Run next 10</button><button class="btn" data-act="nb-all">Run all remaining</button>' : '')) + '</div></div>';
    var sfn = sfNeed().length;
    if (sfn || sf.msg || sf.run) {
      h += '<div class="panel"><h2>Saturated fat</h2><p class="note">' + (sfn ? sfn + ' matched foods have no saturated fat value yet. This fills it in from USDA in a few requests, without re-matching your recipes.' : 'All matched foods have a saturated fat value.') + '</p>' +
        (sf.run ? '<p class="note">Working... ' + sf.done + ' of ' + sf.total + ' foods</p>' : '') +
        (sf.msg ? '<p class="note warn">' + esc(sf.msg) + '</p>' : '') +
        (!sf.run && sfn ? '<div class="photobar"><button class="btn primary" data-act="sf-run">Fill in saturated fat</button></div>' : '') + '</div>';
    }
    if (fl.length) {
      h += '<div class="panel"><h2>Worth a look (' + fl.length + ')</h2><p class="note">Open a recipe, then tap Review ingredients.</p><ul class="blist">' + fl.map(function (r) {
        return '<li><a href="#/recipe/' + esc(r.id) + '">' + esc(r.title) + '</a><span class="note"> ' + r.n + ' to check</span></li>';
      }).join('') + '</ul></div>';
    }
    return shell('settings', '<div class="tgwrap">' + h + '</div>');
  }


  /* ---------- Shared ingredients and swap suggestions ---------- */

  var PERISH = ['Produce', 'Meat and seafood', 'Dairy and eggs'];

  function shKeys(r, stap) {
    var out = {};
    (r.ingredients || []).forEach(function (ing) {
      if (ing.h != null) { return; }
      var key = gKey(ing.n);
      if (!key) { return; }
      var dsp = gKey(ing.n, true) || key;
      var cm = key.match(/^(.+) cloves?$/);
      if (cm) { key = cm[1]; dsp = cm[1]; }
      if (stap[key]) { return; }
      if (!out[key]) { out[key] = dsp; }
    });
    return out;
  }

  function shStap() {
    var stap = {};
    gState().staples.forEach(function (x) { var k = gKey(x); if (k) { stap[k] = 1; } });
    return stap;
  }

  function shSuggest(dayKey) {
    var w = gWeek();
    var stap = shStap();
    var week = {};
    var planned = {};
    w.days.forEach(function (d) {
      if (!d.r) { return; }
      planned[d.r.id] = 1;
      if (d.k === dayKey) { return; }
      var ks = shKeys(d.r, stap);
      Object.keys(ks).forEach(function (k) { if (!week[k]) { week[k] = ks[k]; } });
    });
    var out = [];
    var untagged = 0;
    db.recipes.forEach(function (r) {
      if (planned[r.id]) { return; }
      if (!(r.cat && r.cat.length)) { untagged++; return; }
      if (r.cat.indexOf('Dinner') < 0) { return; }
      var ks = shKeys(r, stap);
      var hit = Object.keys(ks).filter(function (k) { return week[k]; });
      if (!hit.length) { return; }
      var f = hasNutri(r) ? flagsOf(r) : null;
      var fit = !f ? 'unknown' : (f.some(function (x) { return x.indexOf('Net carbs') === 0; }) ? 'over' : 'ok');
      out.push({ r: r, hit: hit.map(function (k) { return week[k]; }), fit: fit });
    });
    out.sort(function (a, b) {
      if ((a.fit === 'over') !== (b.fit === 'over')) { return a.fit === 'over' ? 1 : -1; }
      if (b.hit.length !== a.hit.length) { return b.hit.length - a.hit.length; }
      return a.r.title.localeCompare(b.r.title);
    });
    return { list: out.slice(0, 8), untagged: untagged };
  }

  function sharedView() {
    var data = groceryData();
    var w = data.w;
    var items = data.items.filter(function (x) { return !x.manual && !x.staple; });
    var h = '<div class="gtop"><a class="btn" href="#/plan" aria-label="Back to plan">' + CIC.back + '</a><div class="gttl"><h1>Shared ingredients</h1><span>' + esc(w.label) + ' · ' + w.days.filter(function (d) { return d.r; }).length + ' dinners</span></div></div>';
    if (ui.shDay) {
      var dd = null;
      w.days.forEach(function (d) { if (d.k === ui.shDay) { dd = d; } });
      if (dd && dd.r) {
        var sg = shSuggest(dd.k);
        h = '<div class="gtop"><button type="button" class="btn" data-act="sh-back" aria-label="Back to shared ingredients">' + CIC.back + '</button><div class="gttl"><h1>Swap ' + DAYNAMES[dd.i] + '</h1><span>Now: ' + esc(dd.r.title) + '</span></div></div>';
        h += '<div class="shsec"><span>Dinners that reuse this week\'s ingredients</span></div>';
        if (!sg.list.length) { h += '<p class="note">Nothing found. Only recipes tagged Dinner that share an ingredient with the other days are listed.</p>'; }
        h += sg.list.map(function (x) {
          var fit = x.fit === 'ok' ? '<span class="shtag ok">Net carbs OK</span>' : x.fit === 'over' ? '<span class="shtag bad">Over carb limit</span>' : '<span class="shtag">No nutrition yet</span>';
          return '<div class="shsw"><div class="swt"><a href="#/recipe/' + esc(x.r.id) + '">' + esc(x.r.title) + '</a>' + fit + '</div>' +
            '<div class="shuse">Uses ' + x.hit.length + ': ' + esc(x.hit.slice(0, 4).join(', ')) + (x.hit.length > 4 ? ' and ' + (x.hit.length - 4) + ' more' : '') + '</div>' +
            '<div class="swb"><button type="button" class="btn' + (x.fit === 'over' ? '' : ' primary') + '" data-act="sh-swap" data-k="' + dd.k + '" data-id="' + esc(x.r.id) + '">' + (x.fit === 'over' ? 'Swap in anyway' : 'Swap in') + '</button></div></div>';
        }).join('');
        if (sg.untagged) { h += '<p class="note">' + sg.untagged + (sg.untagged === 1 ? ' recipe has' : ' recipes have') + ' no Type yet and ' + (sg.untagged === 1 ? 'is' : 'are') + ' not included. Tag them under Settings, Tag recipes.</p>'; }
        return shell('plan', '<div class="tgwrap">' + h + '</div>');
      }
      ui.shDay = null;
    }
    var chips = w.days.map(function (d) {
      return '<button type="button" class="gd" data-act="sh-day" data-k="' + d.k + '"' + (d.r ? '' : ' disabled') + '>' + DAYNAMES[d.i] + '<i>' + (d.r ? esc(d.r.title) : '') + '</i></button>';
    }).join('');
    if (ui.shMsg) { h += '<p class="note shok">' + esc(ui.shMsg) + '</p>'; }
    var once = items.filter(function (x) { return x.src.length === 1 && PERISH.indexOf(x.sec) >= 0; });
    var more = items.filter(function (x) { return x.src.length === 1 && PERISH.indexOf(x.sec) < 0; }).length;
    var shared = items.filter(function (x) { return x.src.length >= 2; });
    shared.sort(function (a, b) { return b.src.length - a.src.length || (a.name < b.name ? -1 : 1); });
    if (!w.days.some(function (d) { return d.r; })) { return shell('plan', '<div class="tgwrap">' + h + '<p class="note">Plan some dinners first.</p></div>'); }
    h += '<p class="note">Tap a day to find a dinner that reuses what you already buy.</p><div class="gdays" role="group" aria-label="Find a swap">' + chips + '</div>';
    h += '<div class="shsec"><span>Used once · may go to waste</span><span>' + once.length + '</span></div>';
    h += once.length ? '<div class="shcard">' + once.map(function (x) {
      return '<div class="shit"><div class="nm"><b>' + esc(x.name) + '</b><span>' + esc(x.src[0].title) + ' · ' + x.src[0].day + '</span></div><span class="shtag w">' + esc(x.sec.split(' ')[0]) + '</span></div>';
    }).join('') + '</div>' : '<p class="note">Nothing fresh is used only once.</p>';
    h += '<div class="shsec"><span>Shared by 2 or more</span><span>' + shared.length + '</span></div>';
    h += shared.length ? '<div class="shcard">' + shared.map(function (x) {
      return '<div class="shit"><div class="nm"><b>' + esc(x.name) + '</b><span>' + esc(x.src.map(function (s) { return s.day; }).join(', ')) + '</span></div><span class="shct">' + x.src.length + ' recipes</span></div>';
    }).join('') + '</div>' : '<p class="note">No ingredient is shared yet.</p>';
    h += '<p class="note">' + (more ? more + ' other items (pantry, frozen, bakery) are used once and not listed. ' : '') + 'Staples are hidden. This counts recipes, not amounts.</p>';
    return shell('plan', '<div class="tgwrap">' + h + '</div>');
  }

  function sharedAct(act, el) {
    if (act === 'sh-day') { ui.shDay = el.getAttribute('data-k'); ui.shMsg = ''; rerender(); window.scrollTo(0, 0); return; }
    if (act === 'sh-back') { ui.shDay = null; rerender(); window.scrollTo(0, 0); return; }
    if (act === 'sh-swap') {
      var k = el.getAttribute('data-k');
      var r = byId(el.getAttribute('data-id'));
      if (!r) { return; }
      db.plan[k] = r.id; save();
      ui.shDay = null; ui.shMsg = 'Swapped to ' + r.title + '.';
      rerender(); window.scrollTo(0, 0);
    }
  }

  /* ---------- list editing ---------- */

  function cfgRemove(kind, v) {
    if (kind !== 'tags') { db.config[kind] = db.config[kind].filter(function (x) { return x !== v; }); }
    db.recipes.forEach(function (r) {
      if (kind === 'cats') { r.cat = (r.cat || []).filter(function (x) { return x !== v; }); }
      else if (kind === 'cuisines') { if (r.cuisine === v) { r.cuisine = ''; } }
      else { r.tags = (r.tags || []).filter(function (x) { return x !== v; }); }
    });
    save();
  }

  function cfgRename(kind, oldV, newV) {
    function swap(arr) {
      var out = [];
      (arr || []).forEach(function (x) { var y = x === oldV ? newV : x; if (out.indexOf(y) < 0) { out.push(y); } });
      return out;
    }
    if (kind !== 'tags') { db.config[kind] = swap(db.config[kind]); }
    db.recipes.forEach(function (r) {
      if (kind === 'cats') { r.cat = swap(r.cat); }
      else if (kind === 'cuisines') { if (r.cuisine === oldV) { r.cuisine = newV; } }
      else { r.tags = swap(r.tags); }
    });
    save();
  }

  /* ---------- review form: insert below the cursor, drag to reorder ---------- */

  function insertRow(row) {
    var d = ui.draft;
    var pos = (ui.focusRow == null || ui.focusRow >= d.ingr.length) ? d.ingr.length : ui.focusRow + 1;
    d.ingr.splice(pos, 0, row);
    ui.focusRow = pos;
    rerender();
    var e = document.querySelector('[data-ing="' + pos + '"]');
    if (e) {
      e.focus();
      try { e.scrollIntoView({ block: 'nearest' }); } catch (er) { /* ignore */ }
    }
  }

  function moveRow(from, to) {
    var a = ui.draft.ingr;
    if (from === to || from < 0 || to < 0 || from >= a.length || to >= a.length) { return; }
    var r = a.splice(from, 1)[0];
    a.splice(to, 0, r);
    ui.focusRow = to;
  }

  function moveStep(from, to) {
    var d = ui.draft;
    var L = stepItems(d);
    if (from === to || from < 0 || to < 0 || from >= L.length || to >= L.length) { return; }
    var it = L.splice(from, 1)[0];
    L.splice(to, 0, it);
    syncSteps(d);
  }

  var drag = null;
  var press = null;

  function clearMarks() {
    Array.prototype.forEach.call(document.querySelectorAll('.rrow, .srow'), function (r) { r.classList.remove('dropmark-up'); r.classList.remove('dropmark-down'); });
  }

  function dragMove(ev) {
    if (!drag) { return; }
    var dy = (ev.clientY - drag.startY) + (window.pageYOffset - drag.startScroll);
    drag.row.style.transform = 'translateY(' + dy + 'px)';
    var target = drag.mids[drag.n] + dy;
    var best = drag.n;
    var dist = 1e9;
    drag.mids.forEach(function (m, i) { var dd = Math.abs(m - target); if (dd < dist) { dist = dd; best = i; } });
    drag.to = best;
    clearMarks();
    if (best < drag.n) { drag.rows[best].classList.add('dropmark-up'); }
    if (best > drag.n) { drag.rows[best].classList.add('dropmark-down'); }
    if (ev.clientY < 70) { window.scrollBy(0, -14); }
    if (ev.clientY > window.innerHeight - 70) { window.scrollBy(0, 14); }
  }

  function dragEnd() {
    if (!drag) { return; }
    var d = drag;
    drag = null;
    if (d.to !== d.n) { if (d.kind === 's') { moveStep(d.n, d.to); } else { moveRow(d.n, d.to); } }
    rerender();
  }

  document.addEventListener('pointerdown', function (ev) {
    ui.lastPtr = ev.pointerType || '';
    var t = ev.target;
    var sg = t.closest ? t.closest('[data-sgrip]') : null;
    if (sg && ui.sreorder && ui.draft) {
      var srows = Array.prototype.slice.call(document.querySelectorAll('.srow'));
      var sn2 = +sg.getAttribute('data-sgrip');
      drag = {
        kind: 's', n: sn2, to: sn2, row: srows[sn2], rows: srows, startY: ev.clientY, startScroll: window.pageYOffset,
        mids: srows.map(function (r) { var b = r.getBoundingClientRect(); return b.top + b.height / 2; })
      };
      srows[sn2].classList.add('dragging');
      try { sg.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      ev.preventDefault();
      return;
    }
    var g = t.closest ? t.closest('[data-grip]') : null;
    if (g && ui.reorder && ui.draft) {
      var rows = Array.prototype.slice.call(document.querySelectorAll('.rrow'));
      var n = +g.getAttribute('data-grip');
      drag = {
        n: n, to: n, row: rows[n], rows: rows, startY: ev.clientY, startScroll: window.pageYOffset,
        mids: rows.map(function (r) { var b = r.getBoundingClientRect(); return b.top + b.height / 2; })
      };
      rows[n].classList.add('dragging');
      try { g.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      ev.preventDefault();
      return;
    }
    if (ev.pointerType === 'touch' && ui.draft && !ui.reorder && t.closest && t.closest('.irow')) {
      if (press) { clearTimeout(press.timer); }
      press = { x: ev.clientX, y: ev.clientY, timer: setTimeout(function () {
        press = null;
        ui.reorder = true;
        rerender();
        try { if (navigator.vibrate) { navigator.vibrate(30); } } catch (e2) { /* ignore */ }
      }, 550) };
    }
  });

  document.addEventListener('pointermove', function (ev) {
    if (drag) { dragMove(ev); return; }
    if (press && (Math.abs(ev.clientX - press.x) > 8 || Math.abs(ev.clientY - press.y) > 8)) { clearTimeout(press.timer); press = null; }
  });

  function pointerDone() {
    if (press) { clearTimeout(press.timer); press = null; }
    dragEnd();
  }
  document.addEventListener('pointerup', pointerDone);
  document.addEventListener('pointercancel', pointerDone);

  document.addEventListener('contextmenu', function (ev) {
    if (ui.lastPtr === 'touch' && ui.draft && ev.target.closest && ev.target.closest('.irow')) { ev.preventDefault(); }
  });

  document.addEventListener('focusin', function (ev) {
    var n = ev.target.getAttribute && ev.target.getAttribute('data-ing');
    if (n != null && n !== '') { ui.focusRow = +n; }
  });

  /* ---------- events ---------- */

  document.addEventListener('change', function (ev) {
    var t = ev.target;
    var pid = t.getAttribute && t.getAttribute('data-photo');
    if (pid) {
      var pf0 = t.files && t.files[0];
      if (pf0) { setPhoto(pid, pf0); }
      try { t.value = ''; } catch (e) { /* ignore */ }
      return;
    }
    if (t.getAttribute && t.getAttribute('data-shots')) {
      var sf = t.files ? Array.prototype.slice.call(t.files) : [];
      try { t.value = ''; } catch (e) { /* ignore */ }
      if (sf.length) { shotAdd(sf); }
      return;
    }
    if (t.getAttribute && t.getAttribute('data-bulk')) {
      var bf = t.files && t.files[0];
      if (bf) {
        var rd = new FileReader();
        rd.onload = function () { bulkLoad(String(rd.result || '')); rerender(); };
        rd.onerror = function () { bulkUi.msg = 'Could not read that file.'; rerender(); };
        rd.readAsText(bf);
      }
      return;
    }
    if (t.getAttribute && t.getAttribute('data-sort')) {
      ui.sort = t.value;
      try { localStorage.setItem(SORT_KEY, t.value); } catch (e) { /* ignore */ }
      rerender(); return;
    }
    var fk = t.getAttribute && t.getAttribute('data-filter');
    if (fk) { ui[fk] = t.value; rerender(); return; }
    var lk = t.getAttribute && t.getAttribute('data-lim');
    if (lk) {
      var lv = t.value.trim();
      var num = lv === '' ? null : parseFloat(lv);
      pf().limits[lk] = (num == null || isNaN(num) || num < 0) ? null : num;
      save(); rerender(); return;
    }
    var ak = t.getAttribute && t.getAttribute('data-av');
    if (ak != null) {
      var av = t.value.trim();
      var list = pf().avoid;
      if (av) { list[+ak] = av; } else { list.splice(+ak, 1); }
      save(); rerender(); return;
    }
    var ck = t.getAttribute && t.getAttribute('data-cfg');
    if (ck) {
      var oldV = t.getAttribute('data-old');
      var nv = t.value.trim();
      if (nv && nv !== oldV) { cfgRename(ck, oldV, nv); }
      rerender();
    }
  });

  document.addEventListener('keydown', function (ev) {
    var t = ev.target;
    if (ev.key === 'Enter' && t.id && t.id.indexOf('add-') === 0) {
      var b = t.parentNode.querySelector('[data-act="cfg-add"]');
      if (b) { b.click(); }
    }
    if (ev.key === 'Enter' && t.id === 'avadd') {
      var ab = t.parentNode.querySelector('[data-act="av-add"]');
      if (ab) { ab.click(); }
    }
    if (ev.key === 'Enter' && t.id === 'nsearch') {
      var sb2 = t.parentNode.querySelector('[data-act="nutri-search"]');
      if (sb2) { sb2.click(); }
    }
  });

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var el = t.closest ? t.closest('[data-act]') : null;
    if (!el) { return; }
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    if (act === 'close') {
      if (el.className.indexOf('modal') >= 0 && t !== el) { return; }
      ui.modal = null; rerender(); return;
    }
    if (/^s-/.test(act) && ui.draft) {
      var sn = parseInt(el.getAttribute('data-n'), 10);
      if (stepAction(act, isNaN(sn) ? -1 : sn)) { rerender(); }
      return;
    }
    if (/^g-/.test(act)) { groceryAct(act, el); return; }
    if (/^tg-/.test(act)) { tagAct(act, el); return; }
    if (/^sh-/.test(act)) { sharedAct(act, el); return; }
    if (act === 'nb-test') { nbRun(10); return; }
    if (act === 'nb-all') { nbRun(0); return; }
    if (act === 'nb-stop') { nb.stop = true; return; }
    if (act === 'cook-sheet') { ui.cookSheet = !ui.cookSheet; rerender(); return; }
    if (act === 'cook-all') { ui.cookAll = el.getAttribute('data-v') === '1'; rerender(); return; }
    if (act === 'ing-tick') {
      var tr = byId(cur.id);
      if (!tr) { return; }
      var tm = cookDoneMap(tr.id);
      var tk = el.getAttribute('data-i');
      if (tm[tk]) { delete tm[tk]; } else { tm[tk] = 1; }
      try { sessionStorage.setItem('recipeapp.cookdone.' + tr.id, JSON.stringify(tm)); } catch (e2) { /* ignore */ }
      Array.prototype.forEach.call(document.querySelectorAll('[data-ci="' + tk + '"]'), function (n) {
        if (tm[tk]) { n.classList.add('done'); } else { n.classList.remove('done'); }
        n.setAttribute('aria-pressed', tm[tk] ? 'true' : 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll('.cdn'), function (n) { n.textContent = cookCountText(tr); });
      return;
    }
    if (act === 'theme') { try { localStorage.setItem(THEME_KEY, el.getAttribute('data-v')); } catch (e) { /* ignore */ } applyTheme(); rerender(); return; }
    if (act === 'lib-view') { ui.libView = id === 'grid' ? 'grid' : 'list'; try { localStorage.setItem(LIBV_KEY, ui.libView); } catch (e) { /* ignore */ } rerender(); return; }
    if (act === 'fchip') {
      var fk2 = el.getAttribute('data-k');
      var fv = el.getAttribute('data-v');
      if (fk2 === 'sort') { ui.sort = fv; try { localStorage.setItem(SORT_KEY, fv); } catch (e) { /* ignore */ } }
      else if (fk2 === 'fCat' || fk2 === 'fCuisine' || fk2 === 'fTag') { ui[fk2] = fv; }
      rerender(); return;
    }
    if (act === 'fsheet') { ui.fsheet = true; rerender(); return; }
    if (act === 'fsheet-close') { ui.fsheet = false; rerender(); return; }
    if (act === 'clear-filters') { ui.fCat = 'All'; ui.fCuisine = 'All'; ui.fTag = 'All'; rerender(); return; }
    if (act === 'preset') {
      var zPid = el.getAttribute('data-id'), zPs = pf(); if (!zPs.presets) { zPs.presets = []; }
      var zPix = zPs.presets.indexOf(zPid); if (zPix >= 0) { zPs.presets.splice(zPix, 1); } else { zPs.presets.push(zPid); }
      save(); rerender(); return;
    }
    if (act === 'sugg-use') {
      var zSk = el.getAttribute('data-k'), zPu = pf();
      var zLU = LIMITS.filter(function (x) { return x.k === zSk; })[0];
      var zSg = suggestFor(zLU, zPu);
      if (zSg) { zPu.limits[zSk] = zSg.v; if (!zPu.meals) { zPu.meals = {}; } zPu.meals[zSk] = []; save(); rerender(); }
      return;
    }
    if (act === 'sf-run') { sfRun(); return; }
    if (act === 'lim-ap') { var zAk = el.getAttribute('data-k'); ui.limOpen = ui.limOpen === zAk ? null : zAk; rerender(); return; }
    if (act === 'lim-meal') {
      var zMk = el.getAttribute('data-k'), zMm = el.getAttribute('data-m');
      var zPp = pf(); if (!zPp.meals) { zPp.meals = {}; }
      var zLL = LIMITS.filter(function (x) { return x.k === zMk; })[0];
      var zCur = limMeals(zPp, zLL).slice();
      if (zMm === 'All meals') { zCur = []; } else { var zIx = zCur.indexOf(zMm); if (zIx >= 0) { zCur.splice(zIx, 1); } else { zCur.push(zMm); } }
      zCur = MEALS.filter(function (x) { return zCur.indexOf(x) >= 0; });
      zPp.meals[zMk] = zCur; save(); rerender(); return;
    }
    if (act === 'av-add') {
      var ai = document.getElementById('avadd');
      var aw = ai ? ai.value.trim() : '';
      var al = pf().avoid;
      if (aw && al.map(function (x) { return x.toLowerCase(); }).indexOf(aw.toLowerCase()) < 0) { al.push(aw); save(); }
      rerender(); return;
    }
    if (act === 'av-del') { pf().avoid.splice(+el.getAttribute('data-n'), 1); save(); rerender(); return; }
    if (act === 'prof-ok') { pf().confirmed = true; save(); rerender(); return; }
    if (act === 'cfg-add') {
      var kind = el.getAttribute('data-kind');
      var inp = document.getElementById('add-' + kind);
      var nv = inp ? inp.value.trim() : '';
      if (nv && db.config[kind].map(function (x) { return x.toLowerCase(); }).indexOf(nv.toLowerCase()) < 0) { db.config[kind].push(nv); save(); }
      rerender(); return;
    }
    if (act === 'cfg-up' || act === 'cfg-down') {
      var arr = db.config[el.getAttribute('data-kind')];
      var ci = +el.getAttribute('data-n');
      var cj = act === 'cfg-up' ? ci - 1 : ci + 1;
      if (cj >= 0 && cj < arr.length) { var tmp = arr[ci]; arr[ci] = arr[cj]; arr[cj] = tmp; save(); }
      rerender(); return;
    }
    if (act === 'cfg-del') {
      var dk = el.getAttribute('data-kind');
      var dv = el.getAttribute('data-v');
      if (ui.confirmCfg === dk + '|' + dv) { cfgRemove(dk, dv); ui.confirmCfg = null; } else { ui.confirmCfg = dk + '|' + dv; }
      rerender(); return;
    }
    if (act === 'nutri-go' || act === 'nutri-redo') {
      var nr0 = byId(id);
      if (nr0 && !ui.nutri.busy) { nutriMatch(nr0, act === 'nutri-redo'); }
      return;
    }
    if (act === 'nutri-review') { ui.nutri.review = id; ui.nutri.pick = null; ui.nutri.gram = null; ui.nutri.msg = ''; rerender(); return; }
    if (act === 'nutri-close') { ui.nutri.review = null; ui.nutri.pick = null; ui.nutri.gram = null; rerender(); return; }
    if (act === 'nutri-gset') {
      var zgk = el.getAttribute('data-k');
      ui.nutri.gram = ui.nutri.gram === zgk ? null : zgk; ui.nutri.pick = null; ui.nutri.gmsg = '';
      rerender(); return;
    }
    if (act === 'nutri-gsave' || act === 'nutri-gclear') {
      var zgr = byId(cur.id);
      var zgm = zgr && zgr.nm && zgr.nm[el.getAttribute('data-k')];
      if (!zgm) { return; }
      if (act === 'nutri-gclear') { delete zgm.g; ui.nutri.gram = null; ui.nutri.gmsg = ''; save(); rerender(); return; }
      var zgi = document.getElementById('ngram');
      var zgv = zgi ? parseFloat(zgi.value) : NaN;
      if (!(zgv > 0) || zgv > 100000) { ui.nutri.gmsg = 'Enter the total grams as a number above 0.'; rerender(); return; }
      zgm.g = Math.round(zgv * 10) / 10; zgm.skip = false; zgm.ok = true; zgm.flagged = false;
      ui.nutri.gram = null; ui.nutri.gmsg = ''; save(); rerender(); return;
    }
    if (act === 'nutri-change') {
      var ck = el.getAttribute('data-k');
      ui.nutri.pick = ui.nutri.pick === ck ? null : ck; ui.nutri.gram = null; ui.nutri.q = ''; ui.nutri.smsg = ''; ui.nutri.brand = false;
      rerender(); return;
    }
    if (act === 'nutri-brand') { ui.nutri.brand = !!el.checked; var bi = document.getElementById('nsearch'); ui.nutri.q = bi ? bi.value : ui.nutri.q; rerender(); return; }
    if (act === 'nutri-search') {
      var sk = el.getAttribute('data-k');
      var inp = document.getElementById('nsearch');
      nutriSearch(sk, inp ? inp.value : '');
      return;
    }
    if (act === 'nutri-pick' || act === 'nutri-skip' || act === 'nutri-ok') {
      var rr = byId(cur.id);
      var kk = el.getAttribute('data-k');
      if (!rr || !rr.nm || !rr.nm[kk]) { return; }
      if (act === 'nutri-pick') { ui.nutri.pick = null; nutriPick(rr, kk, parseInt(el.getAttribute('data-i'), 10)); return; }
      if (act === 'nutri-skip') { rr.nm[kk].skip = !rr.nm[kk].skip; ui.nutri.pick = null; }
      if (act === 'nutri-ok') { rr.nm[kk].ok = true; }
      save(); rerender(); return;
    }
    if (act === 'sign-in') {
      if (!sb) { return; }
      if (IN_HUB) { hubSignIn(); return; }
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }).then(function (r) {
        if (r && r.error) { setCloudMsg(r.error.message, false); }
      });
      return;
    }
    if (act === 'sign-out') {
      if (!sb) { return; }
      sb.auth.signOut({ scope: 'local' }).then(function () { cloud.user = null; cloud.msg = ''; photoCache = {}; photoFail = {}; rerender(); });
      return;
    }
    if (act === 'sync-now') { syncAll(true).then(function () { rerender(); }); rerender(); return; }
    if (act === 'rm-samples') {
      db.recipes = db.recipes.filter(function (r) { return !r.sample; });
      Object.keys(db.plan).forEach(function (k) { if (!byId(db.plan[k])) { delete db.plan[k]; } });
      save(); rerender(); return;
    }
    if (act === 'sv+' || act === 'sv-') {
      var r = byId(id);
      if (!r) { return; }
      var v = servingsOf(r) + (act === 'sv+' ? 1 : -1);
      if (v < 1) { v = 1; }
      if (v > 99) { v = 99; }
      ui.servings[id] = v;
      rerender(); return;
    }
    if (act === 'del') {
      if (ui.confirmDel === id) {
        var delR = byId(id);
        if (delR && delR.photo) { photoRemoveStored(delR.photo); }
        db.recipes = db.recipes.filter(function (x) { return x.id !== id; });
        Object.keys(db.plan).forEach(function (k) { if (db.plan[k] === id) { delete db.plan[k]; } });
        save(); ui.confirmDel = null; location.hash = '#/';
      } else { ui.confirmDel = id; rerender(); }
      return;
    }
    if (act === 'addplan') { ui.modal = { kind: 'day', id: id }; rerender(); return; }
    if (act === 'plan-add') { ui.pickQ = ''; ui.modal = { kind: 'pick', k: el.getAttribute('data-k') }; rerender(); var pqi = document.getElementById('pq'); if (pqi) { pqi.focus(); } return; }
    if (act === 'plan-pick') {
      db.plan[el.getAttribute('data-k')] = id;
      save(); ui.modal = null;
      if (cur.name === 'recipe') { location.hash = '#/plan'; } else { rerender(); }
      return;
    }
    if (act === 'plan-clear') {
      var ck = el.getAttribute('data-k');
      var cr = db.plan[ck] ? byId(db.plan[ck]) : null;
      delete db.plan[ck]; save();
      if (cr) {
        ui.pToast = { msg: 'Removed ' + cr.title, k: ck, id: cr.id };
        clearTimeout(ui.pToastT);
        ui.pToastT = setTimeout(function () { ui.pToast = null; if (cur.name === 'plan') { rerender(); } }, 8000);
      }
      rerender(); return;
    }
    if (act === 'p-undo') {
      var pt = ui.pToast;
      clearTimeout(ui.pToastT);
      if (pt && !db.plan[pt.k] && byId(pt.id)) { db.plan[pt.k] = pt.id; save(); }
      ui.pToast = null; rerender(); return;
    }
    if (act === 'wk+') { ui.weekOffset++; rerender(); return; }
    if (act === 'wk-') { ui.weekOffset--; rerender(); return; }
    if (act === 'c-next') { ui.step++; resetTimer(); rerender(); return; }
    if (act === 'c-prev') { ui.step--; resetTimer(); rerender(); return; }
    if (act === 't-toggle') { timerToggle(); return; }
    if (act === 't-add') { timerAdd(); return; }
    if (act === 't-reset') { resetTimer(); paintTimer(); return; }
    if (act === 't-cycle') { var rr2 = byId(cur.id); var tl = rr2 ? cookSteps(rr2)[ui.step].ts.length : 1; ui.tpick[ui.step] = ((ui.tpick[ui.step] || 0) + 1) % Math.max(tl, 1); resetTimer(); rerender(); return; }
    if (act === 't-pick') { ui.tpick[ui.step] = +el.getAttribute('data-v'); resetTimer(); rerender(); return; }
    if (act === 'pk-open') {
      var pt = el.getAttribute('data-t'), pi = el.getAttribute('data-id') || '', pk = el.getAttribute('data-k');
      ui.pick = (ui.pick && ui.pick.t === pt && ui.pick.id === pi && ui.pick.k === pk) ? null : { t: pt, id: pi, k: pk };
      rerender(); return;
    }
    if (act === 'pk-close') { ui.pick = null; rerender(); return; }
    if (act === 'pk-cat' || act === 'pk-tag' || act === 'pk-cui' || act === 'pk-new') { pkAct(act, el); return; }
    if (act === 'shot-add') { var sfi = document.getElementById('sfile'); if (sfi) { sfi.click(); } return; }
    if (act === 'shot-read') { shotRead(); return; }
    if (act === 'shot-del') { var dn0 = +el.getAttribute('data-n'); var rm = shotUi.list.splice(dn0, 1)[0]; if (rm) { try { URL.revokeObjectURL(rm.url); } catch (e) { /* ignore */ } } rerender(); return; }
    if (act === 'shot-up' || act === 'shot-down') {
      var si = +el.getAttribute('data-n'); var sj = act === 'shot-up' ? si - 1 : si + 1;
      if (sj >= 0 && sj < shotUi.list.length) { var st = shotUi.list[si]; shotUi.list[si] = shotUi.list[sj]; shotUi.list[sj] = st; }
      rerender(); return;
    }
    if (act === 'shot-pick' && ui.draft) { var pn = +el.getAttribute('data-n'); ui.draft.pick = ui.draft.pick === pn ? null : pn; rerender(); return; }
    if (act === 'itab') { ui.importTab = el.getAttribute('data-v'); if (!ui.editId) { ui.draft = null; } rerender(); return; }
    if (act === 'i-read') {
      var ta = document.getElementById('paste');
      var text = ta ? ta.value : ui.importText;
      ui.importText = text;
      if (!text.trim()) { return; }
      startDraft(text); rerender(); return;
    }
    if (act === 'photo-pick') {
      var fi = document.getElementById(el.getAttribute('data-cam') ? 'pfilecam' : 'pfile');
      if (fi) { fi.click(); }
      return;
    }
    if (act === 'bulk-test') { bulkRun(20); return; }
    if (act === 'bulk-all') { bulkRun(0); return; }
    if (act === 'bulk-stop') { bulkUi.stop = true; return; }
    if (act === 'bulk-retry') {
      Object.keys(bulk.done).forEach(function (k) { if (bulk.done[k].s === 'fail') { delete bulk.done[k]; } });
      saveBulk(); rerender(); return;
    }
    if (act === 'bulk-clear') {
      if (bulkUi.run) { return; }
      bulk = { items: [], done: {} }; saveBulk(); bulkUi.msg = ''; rerender(); return;
    }
    if (act === 'photo-del') { removePhoto(id); return; }
    if (act === 'photo-find') {
      var rr = byId(id);
      photoUi.find = { rid: id, q: rr ? rr.title : '', busy: false, msg: '', list: null };
      rerender(); photoSearch(id); return;
    }
    if (act === 'photo-close') { photoUi.find = null; rerender(); return; }
    if (act === 'photo-search') { photoSearch(photoUi.find && photoUi.find.rid); return; }
    if (act === 'photo-use') { photoUse(id, +el.getAttribute('data-i')); return; }
    if (act === 'i-reai' && ui.draft && ui.editId) {
      if (ui.reaiBusy) { return; }
      if (!sb || !cloud.user) { ui.reaiMsg = 'Sign in under Settings to use AI.'; rerender(); return; }
      var zd0 = ui.draft;
      var ztext = zd0.original || ((zd0.title || '') + '\n\nIngredients\n' + zd0.ingr.map(function (i) { return i.h != null ? '# ' + i.h : ((i.qty || '') + ' ' + (i.name || '')).trim(); }).join('\n') + '\n\nInstructions\n' + zd0.steps);
      ui.reaiBusy = true; ui.reaiMsg = ''; rerender();
      sb.functions.invoke(NUTRI_FN, { body: { text: ztext } }).then(function (res) {
        ui.reaiBusy = false;
        if (!ui.draft || ui.draft !== zd0) { return; }
        if (res.error || !res.data || !res.data.recipe) {
          return fnError(res.error).then(function (msg) { ui.reaiMsg = msg; rerender(); });
        }
        var zr = res.data.recipe;
        var zn = linkDraft(zr, 'AI re-read', zd0.cat);
        ui.reaiUndo = { title: zd0.title, servings: zd0.servings, cook: zd0.cook, ingr: zd0.ingr, steps: zd0.steps };
        zd0.title = zn.title || zd0.title; zd0.servings = zn.servings; zd0.cook = zn.cook; zd0.ingr = zn.ingr; zd0.steps = zn.steps;
        ui.reorder = false; ui.sreorder = false; ui.focusRow = null;
        ui.reaiMsg = zr.unclear && zr.unclear.length ? 'Could not read clearly: ' + zr.unclear.join('; ') + '. Check these.' : '';
        rerender();
      });
      return;
    }
    if (act === 'i-reundo' && ui.draft && ui.reaiUndo) {
      var zu = ui.reaiUndo;
      ui.draft.title = zu.title; ui.draft.servings = zu.servings; ui.draft.cook = zu.cook; ui.draft.ingr = zu.ingr; ui.draft.steps = zu.steps;
      ui.reaiUndo = null; ui.reaiMsg = ''; rerender(); return;
    }
    if (act === 'i-ai') {
      var zta = document.getElementById('paste');
      var ztx = zta ? zta.value : ui.importText;
      ui.importText = ztx;
      if (!ztx.trim()) { ui.aiMsg = 'Paste the recipe text first.'; rerender(); return; }
      if (!sb || !cloud.user) { ui.aiMsg = 'Sign in under Settings to use Read with AI.'; rerender(); return; }
      if (ui.aiBusy) { return; }
      ui.aiBusy = true; ui.aiMsg = ''; rerender();
      sb.functions.invoke(NUTRI_FN, { body: { text: ztx } }).then(function (res) {
        ui.aiBusy = false;
        if (res.error || !res.data || !res.data.recipe) {
          return fnError(res.error).then(function (msg) { ui.aiMsg = msg; rerender(); });
        }
        var zrec = res.data.recipe;
        ui.reorder = false; ui.sreorder = false; ui.focusRow = null;
        var zd = linkDraft(zrec, 'AI reading of pasted text', (ui.draft && ui.draft.cat) || []);
        zd.src = ''; zd.img = ''; zd.pick = null; zd.unclear = zrec.unclear || []; zd.ai = true;
        zd.original = ztx;
        ui.draft = zd;
        rerender();
      });
      return;
    }
    if (act === 'i-link') {
      var lu = document.getElementById('linkurl');
      var url = (lu ? lu.value : ui.linkUrl).trim();
      ui.linkUrl = url;
      if (!url) { ui.linkMsg = 'Paste a recipe link first.'; rerender(); return; }
      if (!/^https?:\/\//i.test(url)) { url = 'https://' + url; ui.linkUrl = url; }
      if (!sb || !cloud.user) { ui.linkMsg = 'Sign in under Settings to import from a link.'; rerender(); return; }
      if (ui.linkBusy) { return; }
      ui.linkBusy = true; ui.linkMsg = ''; rerender();
      sb.functions.invoke(NUTRI_FN, { body: { url: url } }).then(function (res) {
        ui.linkBusy = false;
        if (res.error || !res.data || !res.data.recipe) {
          return fnError(res.error).then(function (msg) { ui.linkMsg = msg; rerender(); });
        }
        startLinkDraft(res.data.recipe, res.data.source || url);
        rerender();
      });
      return;
    }
    if (act === 'i-back') { ui.draft = null; ui.reorder = false; ui.sreorder = false; rerender(); return; }
    if (act === 'i-cancel') { if (!ui.editId) { ui.draft = null; } return; }
    if (act === 'i-save') { saveDraft(); return; }
    if (act === 'dcat' && ui.draft) {
      var c = el.getAttribute('data-v');
      var ix = ui.draft.cat.indexOf(c);
      if (ix >= 0) { ui.draft.cat.splice(ix, 1); } else { ui.draft.cat.push(c); }
      rerender(); return;
    }
    if (act === 'i-addrow' && ui.draft) { insertRow({ qty: '', name: '', missing: false }); return; }
    if (act === 'i-addhead' && ui.draft) { insertRow({ h: '' }); return; }
    if (act === 'i-reorder' && ui.draft) { ui.reorder = !ui.reorder; rerender(); return; }
    if ((act === 'i-up' || act === 'i-down') && ui.draft) {
      var ri = +el.getAttribute('data-n');
      var rj = act === 'i-up' ? ri - 1 : ri + 1;
      var ar = ui.draft.ingr;
      if (rj >= 0 && rj < ar.length) { var t2 = ar[ri]; ar[ri] = ar[rj]; ar[rj] = t2; }
      rerender(); return;
    }
    if (act === 'i-tohead' && ui.draft) {
      var hn = +el.getAttribute('data-n');
      var hr = ui.draft.ingr[hn];
      ui.draft.ingr[hn] = hr.h != null ? { qty: '', name: hr.h, missing: false } : { h: (hr.name || hr.qty || '').trim() };
      rerender(); return;
    }
    if (act === 'i-delrow' && ui.draft) {
      var dn = +el.getAttribute('data-n');
      ui.draft.ingr.splice(dn, 1);
      if (ui.focusRow != null && ui.focusRow >= dn) { ui.focusRow = ui.focusRow > 0 ? ui.focusRow - 1 : null; }
      rerender(); return;
    }
  });

  document.addEventListener('click', function (ev) {
    if (!ui.pick) { return; }
    var tg = ev.target;
    if (tg && tg.closest && tg.closest('.pickwrap')) { return; }
    ui.pick = null;
    Array.prototype.forEach.call(document.querySelectorAll('.pkpanel'), function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
    Array.prototype.forEach.call(document.querySelectorAll('.pkbtn.open'), function (n) { n.classList.remove('open'); n.setAttribute('aria-expanded', 'false'); });
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'pk-new') { ev.preventDefault(); var pb = document.querySelector('[data-act="pk-new"]'); if (pb) { pb.click(); } return; }
    if (ev.key === 'Enter' && ev.target && (ev.target.id === 'gn' || ev.target.id === 'ga')) { ev.preventDefault(); var gb = document.querySelector('[data-act="g-add-do"]'); if (gb) { gb.click(); } return; }
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'gsn') { ev.preventDefault(); var gb2 = document.querySelector('[data-act="g-new-do"]'); if (gb2) { gb2.click(); } return; }
    if (ev.key === 'Escape' && ui.pick) { ui.pick = null; rerender(); return; }
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'pfq') { ev.preventDefault(); photoSearch(photoUi.find && photoUi.find.rid); }
  });

  document.addEventListener('input', function (ev) {
    var t = ev.target;
    var sfn = t.getAttribute && t.getAttribute('data-sf');
    if (sfn != null && sfn !== '' && ui.draft) { stepTyped(+sfn, t); return; }
    if (t.id === 'pq') {
      ui.pickQ = t.value;
      var pr = document.getElementById('pres');
      if (pr && ui.modal) { pr.innerHTML = pickResults(ui.modal.k); }
      return;
    }
    if (t.id === 'q') {
      ui.q = t.value;
      var g = document.getElementById('grid');
      if (g) { g.innerHTML = gridHtml(); }
      return;
    }
    var f = t.getAttribute && t.getAttribute('data-field');
    if (f === 'importText') { ui.importText = t.value; return; }
    if (f === 'linkUrl') { ui.linkUrl = t.value; return; }
    if (f && ui.draft) { ui.draft[f] = t.value; return; }
    var n = t.getAttribute && t.getAttribute('data-ing');
    if (n != null && ui.draft) {
      var row = ui.draft.ingr[+n];
      var ff = t.getAttribute('data-f');
      if (row) {
        if (ff === 'head') { row.h = t.value; }
        else {
          row[ff === 'qty' ? 'qty' : 'name'] = t.value;
          if (ff === 'qty') { row.missing = false; t.className = 'inp'; }
        }
      }
    }
  });

  /* ---------- nutrition (USDA through the Supabase function) ---------- */

  var NUTRI_FN = 'smooth-responder';
  var NKEYS = ['kcal', 'sugars', 'carbs', 'protein', 'fat', 'satfat', 'fiber', 'sodium'];
  var NLABEL = { kcal: 'Calories', sugars: 'Total sugars', carbs: 'Carbs', protein: 'Protein', fat: 'Fat', satfat: 'Saturated fat', fiber: 'Fiber', sodium: 'Sodium' };
  var NUNIT = { kcal: '', sugars: ' g', carbs: ' g', protein: ' g', fat: ' g', satfat: ' g', fiber: ' g', sodium: ' mg' };
  var MASS = { g: 1, gram: 1, grams: 1, kg: 1000, oz: 28.3495, ounce: 28.3495, ounces: 28.3495, lb: 453.592, lbs: 453.592, pound: 453.592, pounds: 453.592 };
  var VOL = { tsp: 4.92892, teaspoon: 4.92892, teaspoons: 4.92892, tbsp: 14.7868, tablespoon: 14.7868, tablespoons: 14.7868, cup: 236.588, cups: 236.588,
    c: 236.588, ml: 1, l: 1000, liter: 1000, liters: 1000, pint: 473.176, pints: 473.176, quart: 946.353, quarts: 946.353 };
  var SIZES = ['extra large', 'jumbo', 'large', 'medium', 'small'];

  function nkey(n) { return String(n || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function stemw(w) { w = w.toLowerCase(); return (w.length > 3 && w.slice(-1) === 's' && w.slice(-2) !== 'ss') ? w.slice(0, -1) : w; }
  function words(s) { return String(s || '').toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^a-z]+/).filter(Boolean).map(stemw); }

  function volMl(label) {
    var m = String(label).toLowerCase().match(/\b(tsp|teaspoon|tbsp|tablespoon|cup|fl oz)\b/);
    if (!m) { return 0; }
    var k = m[1];
    return (k === 'tsp' || k === 'teaspoon') ? 4.92892 : (k === 'tbsp' || k === 'tablespoon') ? 14.7868 : k === 'cup' ? 236.588 : 29.5735;
  }

  // Turns one ingredient line (amount + unit) into grams. conf: exact (weight), usda (USDA measure), estimate (assumed), none (cannot convert).
  var nLoad = {};

  // Typical weights in grams for one item, used only when USDA gives no weight. These are estimates.
  var UNITW = ['bunch', 'head', 'can', 'pack', 'bag', 'box', 'jar', 'stalk', 'sprig', 'clove', 'slice', 'handful', 'piece', 'stick', 'block', 'loaf', 'fillet', 'knob'];
  var TYP = [
    [['baby', 'bok', 'choy'], 70], [['bok', 'choy'], 200],
    [['scallion'], 15], [['green', 'onion'], 15], [['scallion', 'bunch'], 100], [['green', 'onion', 'bunch'], 100],
    [['shallot'], 40], [['onion'], 110], [['garlic', 'clove'], 3], [['garlic'], 3], [['garlic', 'head'], 50],
    [['ginger', 'knob'], 25, true], [['celery', 'stalk'], 40], [['carrot'], 60], [['jalapeno'], 15], [['serrano'], 6],
    [['bell', 'pepper'], 120], [['cucumber'], 200], [['zucchini'], 200], [['tomato'], 120], [['avocado'], 150],
    [['lime'], 45], [['lemon'], 60], [['mushroom'], 18], [['broccoli', 'head'], 300], [['cauliflower', 'head'], 600],
    [['lemongrass', 'stalk'], 25], [['thyme', 'sprig'], 1], [['rosemary', 'sprig'], 2],
    [['cilantro', 'bunch'], 30], [['parsley', 'bunch'], 30],
    [['noodle', 'pack'], 85], [['ramen', 'pack'], 85], [['ramen'], 85],
    [['tomato', 'can'], 400], [['coconut', 'milk', 'can'], 400], [['tuna', 'can'], 140], [['tofu', 'block'], 400],
    [['tortilla'], 45], [['bun'], 55]
  ];
  var TYPFIX = { bunche: 'bunch', tomatoe: 'tomato', package: 'pack', potatoe: 'potato' };

  function typicalFor(ing) {
    var w = words(String(ing.n || '') + ' ' + String(ing.u || '')).map(function (x) { return TYPFIX[x] || x; });
    var best = null;
    TYP.forEach(function (e) {
      var ok = e[0].every(function (k) { return w.indexOf(k) >= 0; });
      if (!ok) { return; }
      var needsUnit = w.some(function (x) { return UNITW.indexOf(x) >= 0 && e[0].indexOf(x) < 0; });
      if (needsUnit) { return; }
      if (!best || e[0].length > best[0].length) { best = e; }
    });
    return best ? { g: best[1], f: !!best[2] } : null;
  }

  function convert(ing, m) {
    if (ing.q == null) { return { g: 0, conf: 'none', why: 'no amount' }; }
    if (!m || m.skip || !m.food) { return { g: 0, conf: 'none', why: m && m.skip ? 'skipped' : 'no match' }; }
    if (m.g > 0) { return { g: m.g, conf: 'exact', how: 'your amount' }; }
    var q = ing.q;
    var u = String(ing.u || '').toLowerCase().replace(/\.$/, '');
    var ports = m.food.portions || [];
    if (MASS[u]) { return { g: q * MASS[u], conf: 'exact', how: 'by weight' }; }
    var name = words(ing.n);
    if (VOL[u]) {
      var best = null;
      var bs = -1;
      ports.forEach(function (p, i) {
        var ml = volMl(p.label);
        if (!ml) { return; }
        var lw = words(p.label);
        var hit = 0;
        name.forEach(function (w) { if (lw.indexOf(w) >= 0) { hit++; } });
        var sc = hit * 2 - i * 0.01;
        if (sc > bs) { bs = sc; best = { p: p, ml: ml }; }
      });
      if (best) { return { g: q * VOL[u] * best.p.grams / (best.p.amount * best.ml), conf: 'usda', how: 'USDA: ' + best.p.amount + ' x ' + best.p.label + ' = ' + best.p.grams + ' g' }; }
      return { g: q * VOL[u], conf: 'estimate', how: 'assumed 1 g per ml' };
    }
    var zh = nLoad[m.food.fdcId + '|' + nkey(ing.n)];
    if (!ports.length && zh > 0) { return { g: zh, conf: 'estimate', hold: true, how: 'previous amount, updating for the new food' }; }
    var zt = typicalFor(ing);
    if (zt && zt.f) { return { g: q * zt.g, conf: 'estimate', typ: true, how: 'Typical weight: ' + zt.g + ' g each (estimate)' }; }
    var cnt = ports.filter(function (p) {
      return !volMl(p.label) && !/\b(oz|ounce|g|gram|lb|lbs|pound|pounds|kg|kilogram)\b/i.test(String(p.label).replace(/\([^)]*\)/g, ''));
    });
    var pick = null;
    var uw = u ? stemw(u) : '';
    if (uw) { cnt.forEach(function (p) { if (!pick && words(p.label).indexOf(uw) >= 0) { pick = p; } }); }
    if (!pick) {
      var low = String(ing.n).toLowerCase();
      SIZES.forEach(function (sz) { if (!pick && low.indexOf(sz) >= 0) { cnt.forEach(function (p) { if (!pick && String(p.label).toLowerCase().indexOf(sz) >= 0) { pick = p; } }); } });
    }
    if (!pick) { cnt.forEach(function (p) { if (!pick && words(p.label).some(function (w) { return name.indexOf(w) >= 0; })) { pick = p; } }); }
    if (!pick) { cnt.forEach(function (p) { if (!pick && /\b(medium|large)\b/i.test(p.label)) { pick = p; } }); }
    // A whole item with no unit ("1 lemon") and exactly one count measure from USDA: use it.
    if (!pick && !u && cnt.length === 1) { pick = cnt[0]; }
    if (pick) { return { g: q * pick.grams / pick.amount, conf: 'usda', how: 'USDA: ' + pick.amount + ' x ' + pick.label + ' = ' + pick.grams + ' g' }; }
    if (u === 'pinch') { return { g: q * 0.36, conf: 'estimate', how: 'assumed 0.36 g per pinch' }; }
    if (u === 'dash') { return { g: q * 0.6, conf: 'estimate', how: 'assumed 0.6 g per dash' }; }
    if (zt) { return { g: q * zt.g, conf: 'estimate', typ: true, how: 'Typical weight: ' + zt.g + ' g each (estimate)' }; }
    if (m.est && m.est.per > 0) { return { g: q * m.est.per, conf: 'estimate', ai: true, how: 'Estimated by AI: about ' + Math.round(m.est.per) + ' g each' }; }
    return { g: 0, conf: 'none', why: 'no weight for "' + (u || 'whole item') + '"' };
  }

  function calcNutrition(r) {
    var nm = r.nm || {};
    var tot = {};
    var miss = {};
    var have = {};
    NKEYS.forEach(function (k) { tot[k] = 0; miss[k] = false; have[k] = 0; });
    var out = { used: 0, est: 0, total: 0, unconv: [], gap: [], loading: 0, estTyp: 0, items: [], calcKcal: false, matched: 0 };
    r.ingredients.forEach(function (ing, idx) {
      if (ing.h != null) { return; }
      out.total++;
      var m = nm[nkey(ing.n)];
      if (m && m.food) { out.matched++; }
      var res = convert(ing, m);
      out.items.push({ idx: idx, ing: ing, key: nkey(ing.n), m: m, res: res });
      if (!res.g) {
        out.unconv.push(ing.n);
        if (ing.q != null && (res.why === 'no match' || String(res.why).indexOf('no weight') === 0)) { out.gap.push(ing.n); }
        return;
      }
      if (res.hold) { out.loading++; }
      if (res.typ) { out.estTyp++; }
      out.used++;
      if (res.conf === 'estimate') { out.est++; }
      if (m.food.per100g.kcalCalculated) { out.calcKcal = true; }
      NKEYS.forEach(function (k) {
        var v = m.food.per100g[k];
        if (v == null) { miss[k] = true; } else { tot[k] += v * res.g / 100; have[k]++; }
      });
    });
    var sv = r.servings || 1;
    out.per = {};
    NKEYS.forEach(function (k) { out.per[k] = tot[k] / sv; });
    out.miss = miss;
    out.have = have;
    return out;
  }

  function fmtN(k, v) {
    if (k === 'kcal' || k === 'sodium' || v >= 10) { return String(Math.round(v)); }
    return String(Math.round(v * 10) / 10);
  }

  function hasNutri(r) { return !!(r.nm && Object.keys(r.nm).length); }

  function sugarChip(r) {
    if (!hasNutri(r)) { return ''; }
    var c = calcNutrition(r);
    if (!c.used) { return ''; }
    return '<span class="nchip" title="Calculated from USDA data">' + IC.calc + (c.est || c.unconv.length ? '~' : '') + fmtN('sugars', c.per.sugars) + ' g sugar</span>';
  }

  function nutritionPanel(r, slot) {
    var n = ui.nutri;
    if (slot === 'review') { return (hasNutri(r) && n.review === r.id) ? reviewPanel(r, calcNutrition(r)) : ''; }
    var head = '<div class="row"><h2>' + IC.calc + ' Nutrition' + (hasNutri(r) ? ' <small>per serving</small>' : '') + '</h2>';
    if (!hasNutri(r)) {
      return '<section class="panel nutri">' + head + '</div><p class="note">Get calories, sugars and more from the USDA food database.</p>' +
        (n.msg && n.id === r.id ? '<p class="note warn">' + esc(n.msg) + '</p>' : '') +
        '<div class="row"><button class="btn primary" data-act="nutri-go" data-id="' + esc(r.id) + '"' + (n.busy ? ' disabled' : '') + '>' + (n.busy && n.id === r.id ? 'Matching ingredients...' : 'Calculate nutrition') + '</button></div></section>';
    }
    var c = calcNutrition(r);
    var cells = NKEYS.filter(function (k) { return !(k === 'satfat' && !c.have.satfat); }).map(function (k) {
      return '<div class="ncell"><b>' + fmtN(k, c.per[k]) + '</b><span>' + NLABEL[k] + (NUNIT[k] ? ' (' + NUNIT[k].trim() + ')' : '') + '</span></div>';
    }).join('');
    var notes = [];
    notes.push('Based on ' + c.used + ' of ' + c.total + ' ingredients.');
    if (c.est) { notes.push(c.est + ' amount' + (c.est > 1 ? 's are' : ' is') + ' estimated.'); }
    if (c.unconv.length) { notes.push('Not counted: ' + c.unconv.slice(0, 4).join(', ') + (c.unconv.length > 4 ? ' and ' + (c.unconv.length - 4) + ' more' : '') + '.'); }
    if (c.used && !c.have.satfat) { notes.push('Saturated fat is not loaded for this recipe yet. Use Fill in saturated fat under Settings, Nutrition batch.'); }
    var gaps = NKEYS.filter(function (k) { return c.miss[k] && (k !== 'satfat' || c.have.satfat); }).map(function (k) { return NLABEL[k].toLowerCase(); });
    if (gaps.length) { notes.push('Some foods have no USDA value for ' + gaps.join(', ') + ', so those may be higher.'); }
    if (c.calcKcal) { notes.push('Some calories are calculated from protein, carbs and fat.'); }
    var pending = r.ingredients.filter(function (i) { return i.h == null && i.q != null && !r.nm[nkey(i.n)]; }).length;
    var inc = '';
    if (c.gap.length) { inc = '<p class="ninc"><b>Incomplete.</b> Not counted: ' + esc(c.gap.slice(0, 3).join(', ')) + (c.gap.length > 3 ? ' and ' + (c.gap.length - 3) + ' more' : '') + '. These totals are too low. Tap Review ingredients and set the grams.</p>'; }
    if (c.loading) { inc += '<p class="note">Updating amounts for the food you picked.</p>'; }
    return '<section class="panel nutri">' + head + '</div>' + inc + '<div class="ngrid">' + cells + '</div><p class="note">' + esc(notes.join(' ')) + '</p>' +
      (n.msg && n.id === r.id ? '<p class="note warn">' + esc(n.msg) + '</p>' : '') +
      '<div class="row"><button class="btn outline" data-act="nutri-review" data-id="' + esc(r.id) + '">Review ingredients</button>' +
      (pending > 0 ? '<button class="btn primary" data-act="nutri-go" data-id="' + esc(r.id) + '">' + (n.busy ? 'Matching...' : 'Match ' + pending + ' new') + '</button>' : '') +
      '<button class="btn" data-act="nutri-redo" data-id="' + esc(r.id) + '"' + (n.busy ? ' disabled' : '') + '>Start over</button></div></section>';
  }

  var CONFTXT = { exact: 'weighed', usda: 'USDA measure', estimate: 'estimate', none: 'not counted' };

  function reviewPanel(r, c) {
    var n = ui.nutri;
    var rows = c.items.map(function (it) {
      var m = it.m;
      var f = m && m.food;
      var open = n.pick === it.key;
      var flag = m && m.flagged && !m.ok && !m.skip;
      var line = '<div class="nrow' + (flag ? ' flag' : '') + '"><div class="nl"><b>' + esc(amount(it.ing, 1)) + ' ' + esc(it.ing.n) + '</b>' +
        '<span class="nm">' + (m && m.skip ? 'Skipped (not counted)' : f ? esc(f.name) + ' <small>(' + esc(f.type) + (f.brand ? ', ' + esc(f.brand) : '') + ')</small>' : (it.ing.q == null ? 'No amount given' : 'No USDA match')) + '</span>' +
        '<span class="nb nb-' + it.res.conf + '">' + CONFTXT[it.res.conf] + (it.res.g ? ': ' + Math.round(it.res.g) + ' g' : '') + (it.res.conf === 'none' && it.res.why ? ' (' + esc(it.res.why) + ')' : '') + '</span>' +
        (it.res.how && it.res.conf !== 'exact' ? '<small class="how">' + esc(it.res.how) + '</small>' : '') + '</div>' +
        '<div class="nr">' + (flag && f ? '<button class="btn" data-act="nutri-ok" data-k="' + esc(it.key) + '">Looks right</button>' : '') +
        (f ? '<button class="btn" data-act="nutri-gset" data-k="' + esc(it.key) + '">' + (n.gram === it.key ? 'Close' : (m.g > 0 ? 'Grams: ' + Math.round(m.g) : 'Set grams')) + '</button>' : '') +
        '<button class="btn" data-act="nutri-change" data-k="' + esc(it.key) + '">' + (open ? 'Close' : 'Change') + '</button></div></div>';
      if (n.gram === it.key && m && f) {
        line += '<div class="npick"><div class="nsearch"><input id="ngram" type="number" inputmode="decimal" min="0" step="any" placeholder="Total grams, for example 350" value="' + (m.g > 0 ? esc(String(m.g)) : (it.res.conf === 'estimate' && it.res.g ? String(Math.round(it.res.g)) : '')) + '">' +
          '<button class="btn" data-act="nutri-gsave" data-k="' + esc(it.key) + '">Save</button></div>' +
          '<small class="how">Total weight of ' + esc(amount(it.ing, 1)) + ' ' + esc(it.ing.n) + ', as written in the recipe.' + (!(m.g > 0) && it.res.conf === 'estimate' && it.res.g ? ' Suggested ' + Math.round(it.res.g) + ' g.' : '') + '</small>' +
          (n.gmsg ? '<p class="note warn">' + esc(n.gmsg) + '</p>' : '') +
          (m.g > 0 ? '<button class="btn danger" data-act="nutri-gclear" data-k="' + esc(it.key) + '">Use the suggested amount again</button>' : '') + '</div>';
      }
      if (open && m) {
        line += '<div class="npick"><div class="nsearch"><input id="nsearch" type="search" placeholder="Search USDA, for example pork shoulder" value="' + esc(n.q || '') + '" data-k="' + esc(it.key) + '">' +
          '<button class="btn" data-act="nutri-search" data-k="' + esc(it.key) + '"' + (n.sbusy ? ' disabled' : '') + '>' + (n.sbusy ? 'Searching...' : 'Search') + '</button></div>' +
          '<label class="nbrand"><input type="checkbox" data-act="nutri-brand"' + (n.brand ? ' checked' : '') + '> Brand-name foods <small>(search store products instead of basic foods)</small></label>' +
          (n.smsg ? '<p class="note warn">' + esc(n.smsg) + '</p>' : '') + (m.alts || []).map(function (a, i) {
          return '<button class="btn" data-act="nutri-pick" data-k="' + esc(it.key) + '" data-i="' + i + '">' + esc(a.name) + ' <small>(' + esc(a.type) + (a.brand ? ', ' + esc(a.brand) : '') + ')</small></button>';
        }).join('') + '<button class="btn danger" data-act="nutri-skip" data-k="' + esc(it.key) + '">' + (m.skip ? 'Include again' : 'Skip this ingredient') + '</button></div>';
      }
      return line;
    }).join('');
    return '<section class="panel"><div class="row"><h2>' + IC.calc + ' Review ingredients</h2><button class="btn" data-act="nutri-close">Done</button></div>' +
      '<p class="note">Yellow rows are matches to check. "Estimate" means the amount had no USDA weight, so a guess was used.</p>' +
      (n.msg && n.id === r.id ? '<p class="note warn">' + esc(n.msg) + '</p>' : '') + rows + '</section>';
  }

  function compactFood(f, withPortions) {
    var o = { fdcId: f.fdcId, name: f.name, type: f.type, per100g: f.per100g };
    if (f.brand) { o.brand = f.brand; }
    if (withPortions) { o.portions = (f.portions || []).slice(0, 14); }
    return o;
  }

  function fnError(e) {
    if (e && e.context && typeof e.context.json === 'function') {
      return e.context.json().then(function (j) { return (j && j.error) || e.message; }).catch(function () { return e.message; });
    }
    return Promise.resolve((e && e.message) || 'could not reach the nutrition service');
  }

  function nutriMatch(r, redo) {
    var n = ui.nutri;
    if (!sb || !cloud.user) { n.id = r.id; n.msg = 'Sign in under Settings first. Nutrition looks foods up through your account.'; rerender(); return; }
    if (redo) { r.nm = {}; }
    if (!r.nm) { r.nm = {}; }
    var names = [];
    var seen = {};
    r.ingredients.forEach(function (ing) {
      if (ing.h != null) { return; }
      var k = nkey(ing.n);
      if (!k || ing.q == null || seen[k] || r.nm[k]) { return; }
      seen[k] = true;
      names.push(ing.n);
    });
    if (!names.length) { n.id = r.id; n.msg = 'Everything is already matched.'; rerender(); return; }
    n.busy = true; n.id = r.id; n.msg = '';
    rerender();
    sb.functions.invoke(NUTRI_FN, { body: { names: names } }).then(function (res) {
      n.busy = false;
      if (res.error) { return fnError(res.error).then(function (t) { n.msg = 'Nutrition lookup failed: ' + t; rerender(); }); }
      (res.data.results || []).forEach(function (m) {
        r.nm[nkey(m.name)] = {
          food: m.chosen ? compactFood(m.chosen, true) : null,
          alts: (m.alts || []).map(function (a) { return compactFood(a, false); }),
          flagged: !!m.flagged, ok: false, skip: false
        };
      });
      save();
      var flaggedCount = names.filter(function (x) { var e = r.nm[nkey(x)]; return e && e.flagged; }).length;
      n.msg = flaggedCount ? flaggedCount + ' match' + (flaggedCount > 1 ? 'es are' : ' is') + ' worth a look. Tap Review ingredients.' : '';
      rerender();
    });
  }

  function nutriSearch(key, text) {
    var n = ui.nutri;
    var r = byId(cur.id);
    var m = r && r.nm && r.nm[key];
    text = String(text || '').trim();
    n.q = text; n.smsg = '';
    if (!m || !text) { n.smsg = 'Type a food to search for.'; rerender(); return; }
    if (!sb || !cloud.user) { n.smsg = 'Sign in under Settings to search.'; rerender(); return; }
    n.sbusy = true; rerender();
    var body = { q: text };
    if (n.brand) { body.branded = true; }
    sb.functions.invoke(NUTRI_FN, { body: body }).then(function (res) {
      n.sbusy = false;
      if (res.error || !res.data) {
        return fnError(res.error).then(function (msg) { n.smsg = msg; rerender(); });
      }
      var seen = {};
      var list = [];
      (res.data.foods || []).concat(m.alts || []).forEach(function (f) {
        if (!f || seen[f.fdcId] || (m.food && f.fdcId === m.food.fdcId)) { return; }
        seen[f.fdcId] = true; list.push(compactFood(f, false));
      });
      m.alts = list.slice(0, 10);
      n.smsg = (res.data.foods || []).length ? '' : 'No USDA foods found for that search.';
      save(); rerender();
    });
  }

  function nutriPick(r, key, i) {
    var m = r.nm && r.nm[key];
    if (!m || !m.alts || !m.alts[i]) { return; }
    var alt = m.alts[i];
    var old = m.food;
    var zing = null;
    r.ingredients.forEach(function (x) { if (!zing && x.h == null && nkey(x.n) === key) { zing = x; } });
    var zold = zing && old ? convert(zing, m) : null;
    var zhk = alt.fdcId + '|' + key;
    m.food = compactFood(alt, true);
    m.food.portions = [];
    if (sb && cloud.user && zold && zold.g > 0 && !(m.g > 0)) { nLoad[zhk] = zold.g; }
    m.alts[i] = old ? compactFood(old, false) : alt;
    m.ok = true; m.skip = false; m.flagged = false;
    ui.nutri.id = r.id; ui.nutri.msg = '';
    save(); rerender();
    if (sb && cloud.user) {
      var zdone = function () { delete nLoad[zhk]; rerender(); };
      sb.functions.invoke(NUTRI_FN, { body: { fdcId: alt.fdcId } }).then(function (res) {
        if (res.error || !res.data) { zdone(); return; }
        if (m.food && m.food.fdcId === alt.fdcId) { m.food.portions = (res.data.portions || []).slice(0, 14); save(); }
        zdone();
      }, zdone);
    }
  }

  /* ---------- health rules (profile) ---------- */

  var LIMITS = [
    { k: 'netcarbs', label: 'Net carbs', unit: 'g', dir: 'max', hint: 'carbs minus fiber', meal: 'Dinner' },
    { k: 'sugars', label: 'Total sugars', unit: 'g', dir: 'max', hint: '' },
    { k: 'kcal', label: 'Calories', unit: '', dir: 'max', hint: '' },
    { k: 'sodium', label: 'Sodium', unit: 'mg', dir: 'max', hint: '' },
    { k: 'satfat', label: 'Saturated fat', unit: 'g', dir: 'max', hint: '' },
    { k: 'protein', label: 'Protein', unit: 'g', dir: 'min', hint: '' }
  ];
  var DEF_AVOID = ['deep fry', 'deep fried', 'deep frying', 'battered', 'breaded', 'raw broccoli', 'raw cauliflower', 'raw cabbage', 'raw kale', 'coleslaw'];

  function profile() {
    var p = db.config.profile;
    if (p && p.limits && p.avoid) { return p; }
    return { limits: { netcarbs: 20, sugars: null, kcal: null, sodium: null, satfat: null, protein: null }, avoid: DEF_AVOID.slice(), confirmed: false };
  }
  function pf() {
    if (!db.config.profile || !db.config.profile.limits) { db.config.profile = profile(); }
    return db.config.profile;
  }

  var MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  function limMeals(p, L) {
    if (p.meals && p.meals[L.k] !== undefined) { return p.meals[L.k]; }
    return L.meal ? [L.meal] : [];
  }
  function mealSummary(list) { return list.length ? list.join(', ') + (list.length === 1 ? ' only' : '') : 'All meals'; }
  function mealApplies(list, r) {
    if (!list.length) { return true; }
    var cats = (r.cat || []).map(function (x) { return x.toLowerCase(); });
    if (!cats.length) { return true; }
    return list.some(function (m) { return cats.indexOf(m.toLowerCase()) >= 0; });
  }

  function plain(t) { return ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' '; }

  function flagsDetail(r) {
    var p = profile();
    var out = [];
    var c = hasNutri(r) ? calcNutrition(r) : null;
    if (c && c.used) {
      var inc = (c.est || c.unconv.length) ? ' (includes estimates)' : '';
      LIMITS.forEach(function (L) {
        var lim = p.limits[L.k];
        if (lim == null || isNaN(lim)) { return; }
        if (!mealApplies(limMeals(p, L), r)) { return; }
        if (c.have && c.have[L.k] === 0) { out.push({ t: 'gap', m: L.label + ' is not loaded for this recipe, so it was not checked.' }); return; }
        var v = L.k === 'netcarbs' ? Math.max(0, (c.per.carbs || 0) - (c.per.fiber || 0)) : c.per[L.k];
        if (v == null) { return; }
        var shown = Math.round(v * 10) / 10;
        if (L.dir === 'max' && v > lim) { out.push({ t: 'over', m: L.label + ' is ' + shown + (L.unit ? ' ' + L.unit : '') + ' per serving, over your limit of ' + lim + inc + '.' }); }
        if (L.dir === 'min' && v < lim && !c.miss[L.k]) { out.push({ t: 'over', m: L.label + ' is ' + shown + (L.unit ? ' ' + L.unit : '') + ' per serving, under your minimum of ' + lim + inc + '.' }); }
      });
    }
    var ingText = r.ingredients.filter(function (i) { return i.h == null; }).map(function (i) { return plain(i.n); });
    (p.avoid || []).forEach(function (w) {
      var key = plain(w);
      if (key.trim() === '') { return; }
      if (ingText.some(function (t) { return t.indexOf(key) >= 0; })) { out.push({ t: 'avoid', m: 'An ingredient matches your avoid list: "' + w + '".' }); return; }
      var n = 0;
      for (var i = 0; i < r.steps.length; i++) {
        var st = r.steps[i];
        if (st.h != null) { continue; }
        n++;
        if (plain(st.t).indexOf(key) >= 0) { out.push({ t: 'avoid', m: 'Step ' + n + ' matches your avoid list: "' + w + '".' }); return; }
      }
    });
    return out;
  }

  function flagsOf(r) {
    return flagsDetail(r).filter(function (x) { return x.t !== 'gap'; }).map(function (x) { return x.m; });
  }

  function hasRules() {
    var p = profile();
    return !!((p.avoid && p.avoid.length) || LIMITS.some(function (L) { return p.limits[L.k] != null; }));
  }

  /* Fit label: over, check, fit or none (not enough data). Null when no rules are set. */
  function fitOf(r) {
    if (!hasRules()) { return null; }
    var d = flagsDetail(r);
    var has = hasNutri(r);
    var c = has ? calcNutrition(r) : null;
    var reasons = d.map(function (x) { return x.m; });
    if (d.some(function (x) { return x.t === 'over'; })) { return { s: 'over', label: 'Over', reasons: reasons }; }
    if (d.length) { return { s: 'check', label: 'Check', reasons: reasons }; }
    if (!c || !c.used) { return { s: 'none', label: 'No nutrition', reasons: ['Calculate nutrition to check your limits.'] }; }
    var zsoft = c.est - (c.estTyp || 0);
    if (zsoft || c.unconv.length) {
      return { s: 'check', label: 'Check', reasons: ['Nothing is over, but ' + (zsoft ? zsoft + ' amount' + (zsoft > 1 ? 's are' : ' is') + ' estimated' : '') + (zsoft && c.unconv.length ? ' and ' : '') + (c.unconv.length ? c.unconv.length + ' ingredient' + (c.unconv.length > 1 ? 's were' : ' was') + ' not counted' : '') + '.'] };
    }
    return { s: 'fit', label: 'Fits', reasons: [] };
  }

  function fitChip(r) {
    var f = fitOf(r);
    if (!f) { return ''; }
    return '<span class="fitl fit-' + f.s + '" title="' + esc(f.reasons.join(' ')) + '">' + f.label + '</span>';
  }

  function flagChip(r) {
    var f = flagsOf(r);
    return f.length ? '<span class="nchip warnchip" title="' + esc(f.join(' ')) + '">' + f.length + (f.length === 1 ? ' flag' : ' flags') + '</span>' : '';
  }

  function flagsPanel(r) {
    var ft = fitOf(r);
    if (!ft) { return ''; }
    return '<section class="panel nutri"><div class="row"><h2>Flags</h2>' + fitChip(r) + '<span class="sp"></span><a class="btn" href="#/profile">Edit rules</a></div>' +
      (ft.reasons.length ? '<ul class="flags">' + ft.reasons.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' :
        '<p class="note">Nothing here goes against your rules.</p>') +
      '<p class="note">A guide based on your own rules, not medical advice.</p></section>';
  }

  function mealRow(L, p) {
    var list = limMeals(p, L);
    var open = ui.limOpen === L.k;
    var chips = '';
    if (open) {
      chips = '<div class="apchips">' + ['All meals'].concat(MEALS).map(function (m) {
        var on = m === 'All meals' ? !list.length : list.indexOf(m) >= 0;
        return '<button type="button" class="apchip' + (on ? ' on' : '') + '" data-act="lim-meal" data-k="' + L.k + '" data-m="' + m + '" aria-pressed="' + on + '">' + m + '</button>';
      }).join('') + '</div>';
    }
    return '<button type="button" class="apbtn" data-act="lim-ap" data-k="' + L.k + '" aria-expanded="' + open + '">Applies to: ' + esc(mealSummary(list)) + ' <span aria-hidden="true">' + (open ? '\u25B4' : '\u25BE') + '</span></button>' + chips + '</div>';
  }

  /* Suggested starting points. Per-meal values are our own math: the daily guideline split over 3 meals (2,000 calories a day). */
  var PRESETS = [
    { id: 't2d', label: 'Type 2 diabetes' },
    { id: 'chol', label: 'High cholesterol' }
  ];
  var SUGG = {
    sodium: [
      { v: 770, p: ['t2d'], src: 'Dietary Guidelines for Americans 2025\u20132030: under 2,300 mg a day, split over 3 meals' },
      { v: 500, p: ['chol'], src: 'American Heart Association: ideal limit of 1,500 mg a day, split over 3 meals' }
    ],
    satfat: [
      { v: 7, p: ['t2d', 'chol'], src: 'Dietary Guidelines for Americans 2025\u20132030: under 10% of calories, about 22 g a day, split over 3 meals' }
    ]
  };
  function suggestFor(L, p) {
    var sel = p.presets || [];
    var list = (SUGG[L.k] || []).filter(function (x) { return x.p.some(function (id) { return sel.indexOf(id) >= 0; }); });
    if (!list.length) { return null; }
    list.sort(function (a, b) { return a.v - b.v; });
    return list[0];
  }
  function suggestHtml(L, p) {
    var sg = suggestFor(L, p);
    if (!sg || p.limits[L.k] === sg.v) { return ''; }
    return '<div class="sugg"><p><b>Suggested ' + sg.v + (L.unit ? ' ' + L.unit : '') + ' per meal</b><br><small>Our math: ' + esc(sg.src) + '.</small></p>' +
      '<button type="button" class="btn" data-act="sugg-use" data-k="' + L.k + '">Use</button></div>';
  }
  function presetHtml(p) {
    var sel = p.presets || [];
    return '<section class="panel"><h2>Start from a preset</h2><p class="note">Fills in suggestions only. Nothing changes until you tap Use. Suggestions are a guide, not medical advice, so check your numbers with your doctor or dietitian.</p><div class="apchips">' +
      PRESETS.map(function (x) { var on = sel.indexOf(x.id) >= 0; return '<button type="button" class="apchip' + (on ? ' on' : '') + '" data-act="preset" data-id="' + x.id + '" aria-pressed="' + on + '">' + x.label + '</button>'; }).join('') + '</div></section>';
  }

  function profileView() {
    var p = profile();
    var lim = LIMITS.map(function (L) {
      var v = p.limits[L.k];
      return '<div class="limwrap"><div class="crow"><label class="limlbl" for="lim-' + L.k + '">' + L.label + (L.unit ? ' (' + L.unit + ')' : '') + '<small>' + (L.dir === 'max' ? 'flag when over' : 'flag when under') + (L.hint ? ', ' + L.hint : '') + '</small></label>' +
        '<input class="inp lim" id="lim-' + L.k + '" type="number" inputmode="decimal" min="0" step="any" placeholder="No limit" data-lim="' + L.k + '" value="' + (v == null ? '' : esc(String(v))) + '"></div>' + mealRow(L, p).replace(/<\/div>$/, '') + suggestHtml(L, p) + '</div>';
    }).join('');
    var av = (p.avoid || []).map(function (w, i) {
      return '<div class="crow"><input class="inp" aria-label="Avoid word" data-av="' + i + '" value="' + esc(w) + '">' +
        '<button class="btn" data-act="av-del" data-n="' + i + '">Remove</button></div>';
    }).join('');
    return shell('profile', '<div class="top"><h1>Health rules</h1></div><div class="cfgwrap">' +
      (p.confirmed ? '' : '<div class="notice">These start with rules you told me earlier. Check each one and change what is wrong. <button class="btn" data-act="prof-ok">I checked them</button></div>') +
      presetHtml(p) +
      '<section class="panel"><h2>Per-serving limits</h2><p class="note">Recipes get a flag when their calculated nutrition per serving goes past a limit. Leave a box empty for no limit. Needs nutrition calculated on the recipe. Flags are a guide, not medical advice.</p>' + lim + '</section>' +
      '<section class="panel"><h2>Avoid list</h2><p class="note">Words or short phrases to watch for. A recipe gets a flag when its ingredients or steps contain one, for example "deep fry" or "raw broccoli". It is a plain text match, so it can miss other wording.</p>' +
      (av || '<p class="note">None yet.</p>') +
      '<div class="crow"><input class="inp" id="avadd" placeholder="Add a word or phrase" aria-label="Add to avoid list"><button class="btn primary" data-act="av-add">Add</button></div></section></div>');
  }

  /* ---------- own photos (Supabase Storage, private bucket) ---------- */

  var PHOTO_BUCKET = 'recipe-photos';
  var photoUi = { busy: null, msg: '', find: null };
  var photoCache = {};
  var photoPending = {};
  var photoFail = {};

  function photoUrl(r) {
    if (!r || !r.photo) { return ''; }
    var p = r.photo;
    var c = photoCache[p];
    if (c && c.exp > Date.now()) { return c.url; }
    if (!photoPending[p] && sb && cloud.user && !(photoFail[p] && Date.now() - photoFail[p] < 60000)) {
      photoPending[p] = true;
      sb.storage.from(PHOTO_BUCKET).createSignedUrl(p, 3600).then(function (res) {
        photoPending[p] = false;
        if (res && res.data && res.data.signedUrl) { photoCache[p] = { url: res.data.signedUrl, exp: Date.now() + 50 * 60 * 1000 }; softRerender(); }
        else { photoFail[p] = Date.now(); }
      }, function () { photoPending[p] = false; photoFail[p] = Date.now(); });
    }
    return c ? c.url : '';
  }

  function resizeToJpeg(file, maxSide, quality) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var im = new Image();
      im.onload = function () {
        var w = im.naturalWidth;
        var h = im.naturalHeight;
        var k = Math.min(1, (maxSide || 1200) / Math.max(w, h));
        var cw = Math.max(1, Math.round(w * k));
        var ch = Math.max(1, Math.round(h * k));
        var cv = document.createElement('canvas');
        cv.width = cw; cv.height = ch;
        var cx = cv.getContext('2d');
        cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, cw, ch);
        cx.drawImage(im, 0, 0, cw, ch);
        URL.revokeObjectURL(url);
        cv.toBlob(function (b) { if (b) { resolve(b); } else { reject(new Error('encode')); } }, 'image/jpeg', quality || 0.82);
      };
      im.onerror = function () { URL.revokeObjectURL(url); reject(new Error('read')); };
      im.src = url;
    });
  }
  var photoResizer = resizeToJpeg;

  function photoRemoveStored(path) {
    if (!path || !sb || !cloud.user) { return; }
    try { sb.storage.from(PHOTO_BUCKET).remove([path]).then(function () {}, function () {}); } catch (e) { /* ignore */ }
  }

  function setPhoto(rid, file) {
    var r = byId(rid);
    if (!r || !file) { return; }
    if (!sb || !cloud.user) { photoUi.msg = 'Sign in under Settings to add your own photo.'; rerender(); return; }
    if (!/^image\//i.test(file.type || '')) { photoUi.msg = 'Choose an image file.'; rerender(); return; }
    photoUi.busy = rid; photoUi.msg = ''; rerender();
    photoResizer(file).then(function (blob) {
      var path = cloud.user.id + '/' + rid + '-' + Date.now() + '.jpg';
      return sb.storage.from(PHOTO_BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false }).then(function (res) {
        if (res.error) { throw res.error; }
        return path;
      });
    }).then(function (path) {
      var r2 = byId(rid);
      photoUi.busy = null;
      if (!r2) { photoRemoveStored(path); rerender(); return; }
      var old = r2.photo;
      r2.photo = path;
      delete r2.credit;
      if (old && old !== path) { photoRemoveStored(old); }
      save(); rerender();
    }).catch(function (e) {
      photoUi.busy = null;
      var m = e && e.message ? String(e.message) : '';
      photoUi.msg = (m === 'read' || m === 'encode') ? 'Could not read that image. Try a JPEG or PNG.' : 'Could not save the photo' + (m ? ' (' + m + ')' : '') + '. If this keeps happening, the photo storage may not be set up yet.';
      rerender();
    });
  }

  function removePhoto(rid) {
    var r = byId(rid);
    if (!r) { return; }
    if (r.photo) { photoRemoveStored(r.photo); }
    delete r.photo;
    delete r.img;
    delete r.credit;
    photoUi.msg = '';
    save(); rerender();
  }

  function findPanel(r) {
    var f = photoUi.find;
    if (!f || f.rid !== r.id) { return ''; }
    var h = '<div class="panel pfind"><div class="row"><input id="pfq" class="inp" type="text" value="' + esc(f.q) + '" placeholder="Search stock photos"><button class="btn" data-act="photo-search">Search</button><button class="btn" data-act="photo-close">Close</button></div>';
    if (f.busy) { h += '<p class="note">Searching...</p>'; }
    if (f.msg) { h += '<p class="note warn">' + esc(f.msg) + '</p>'; }
    if (f.list && f.list.length) {
      h += '<div class="pgrid">';
      f.list.forEach(function (p, i) {
        h += '<button class="pthumb" data-act="photo-use" data-id="' + esc(r.id) + '" data-i="' + i + '" aria-label="Use this photo"><img src="' + esc(p.thumb) + '" alt="" loading="lazy" referrerpolicy="no-referrer"></button>';
      });
      h += '</div><p class="meta" style="font-size:12px">Photos from <a href="https://pixabay.com" target="_blank" rel="noopener noreferrer">Pixabay</a>. Tap one to save it to this recipe.</p>';
    } else if (f.list && !f.busy && !f.msg) {
      h += '<p class="note">No photos found. Try different words.</p>';
    }
    return h + '</div>';
  }

  function photoSearch(rid) {
    var f = photoUi.find;
    if (!f || f.rid !== rid) { return; }
    var inp = document.getElementById('pfq');
    if (inp) { f.q = inp.value.trim(); }
    if (!f.q || f.busy) { return; }
    if (!sb || !cloud.user) { f.msg = 'Sign in under Settings to search photos.'; rerender(); return; }
    f.busy = true; f.msg = ''; f.list = null; rerender();
    sb.functions.invoke(NUTRI_FN, { body: { photo: f.q } }).then(function (res) {
      f.busy = false;
      if (res.error || !res.data || !res.data.photos) {
        return fnError(res.error).then(function (m) { f.msg = m; rerender(); });
      }
      f.list = res.data.photos; rerender();
    });
  }

  function photoUse(rid, i) {
    var f = photoUi.find;
    var p = f && f.list && f.list[i];
    if (!byId(rid) || !p || f.busy) { return; }
    if (!sb || !cloud.user) { f.msg = 'Sign in under Settings to save a photo.'; rerender(); return; }
    f.busy = true; f.msg = ''; rerender();
    sb.functions.invoke(NUTRI_FN, { body: { photoSave: { id: p.id, rid: rid } } }).then(function (res) {
      if (res.error || !res.data || !res.data.path) {
        f.busy = false;
        return fnError(res.error).then(function (m) { f.msg = m; rerender(); });
      }
      var r = byId(rid);
      if (!r) { photoRemoveStored(res.data.path); photoUi.find = null; rerender(); return; }
      var old = r.photo;
      r.photo = res.data.path;
      delete r.img;
      r.credit = { n: res.data.by || p.by, p: res.data.page || p.page };
      if (old && old !== r.photo) { photoRemoveStored(old); }
      photoUi.find = null; photoUi.msg = '';
      save(); rerender();
    });
  }

  var CAMSVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/></svg>';

  function photoBar(r) {
    var has = !!(r.photo || r.img);
    var busy = photoUi.busy === r.id;
    var dis = busy ? ' disabled' : '';
    var touch = (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) || ('ontouchstart' in window);
    var menu = '<div class="pmenu" role="menu">' +
      (touch ? '<button class="btn" role="menuitem" data-act="photo-pick" data-cam="1"' + dis + '>Take photo</button>' : '') +
      '<button class="btn" role="menuitem" data-act="photo-pick"' + dis + '>' + (has ? 'Change photo' : 'Choose photo') + '</button>' +
      '<button class="btn" role="menuitem" data-act="photo-find" data-id="' + esc(r.id) + '"' + dis + '>Find photo</button>' +
      (has ? '<button class="btn danger" role="menuitem" data-act="photo-del" data-id="' + esc(r.id) + '"' + dis + '>Remove photo</button>' : '') +
      '</div>';
    var body = (busy ? '<p class="note">Saving photo...</p>' : '') + (photoUi.msg ? '<p class="note warn">' + esc(photoUi.msg) + '</p>' : '') + findPanel(r);
    return '<div class="photoctl"><div class="pcam"><button type="button" class="pcamb" aria-label="Photo options" aria-haspopup="menu"' + dis + '>' + CAMSVG + '</button>' + menu + '</div></div>' +
      (body ? '<div class="pbody">' + body + '</div>' : '') +
      '<input type="file" accept="image/*" id="pfile" hidden data-photo="' + esc(r.id) + '">' +
      '<input type="file" accept="image/*" capture="environment" id="pfilecam" hidden data-photo="' + esc(r.id) + '">';
  }

  document.addEventListener('click', function (e) {
    var open = document.querySelectorAll('.pcam.open');
    var b = e.target.closest ? e.target.closest('.pcamb') : null;
    if (b) { var box = b.parentNode; var was = box.classList.contains('open'); for (var i = 0; i < open.length; i++) { open[i].classList.remove('open'); } if (!was) { box.classList.add('open'); } return; }
    for (var k = 0; k < open.length; k++) { open[k].classList.remove('open'); }
  });

  /* ---------- cloud sync (Supabase) ---------- */

  var SB_URL = 'https://bkvikqntpisfnkdlules.supabase.co';
  var SB_KEY = 'sb_publishable_d4KL76DV7rAfWQmUgIWzOA_G1THfOAl';
  var SYNC_KEY = 'recipeapp.sync';
  var sb = null;
  var cloud = { user: null, busy: false, again: false, msg: '', ok: false, at: 0, timer: null };
  var syncState = loadSync();

  function loadSync() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(SYNC_KEY)); } catch (e) { s = null; }
    if (!s || !s.rec) { s = { uid: null, rec: {}, st: '' }; }
    return s;
  }
  function saveSync() {
    try { localStorage.setItem(SYNC_KEY, JSON.stringify(syncState)); } catch (e) { /* ignore */ }
  }
  function stateJson() { return JSON.stringify({ config: db.config, plan: db.plan }); }
  function realRecipes() { return db.recipes.filter(function (r) { return !r.sample; }); }

  function setCloudMsg(msg, ok) {
    cloud.msg = msg; cloud.ok = !!ok;
    if (ok) { cloud.at = Date.now(); }
    var el = document.getElementById('syncstat');
    if (el) { el.textContent = syncText(); }
  }

  function syncText() {
    if (!sb) { return 'Cloud sync is not available. The app still works on this device only.'; }
    if (!cloud.user) { return cloud.msg && !cloud.ok ? 'Sign-in problem: ' + cloud.msg : ''; }
    if (cloud.busy) { return 'Syncing...'; }
    if (cloud.msg && !cloud.ok) { return 'Not synced: ' + cloud.msg; }
    return cloud.at ? 'Synced at ' + new Date(cloud.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.' : 'Signed in.';
  }

  function cloudChanged() {
    if (!cloud.user || !sb) { return; }
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(function () { syncAll(false); }, 1500);
  }

  function failMsg(e) {
    var m = e && e.message ? String(e.message) : 'unknown error';
    return /fetch|network|failed/i.test(m) ? 'no connection. Changes are kept on this device and will upload later.' : m;
  }

  // Upload local changes: changed or new recipes, removed recipes, and lists/plan.
  function pushLocal() {
    var uid = cloud.user.id;
    var up = [], seen = {}, del = [];
    realRecipes().forEach(function (r) {
      seen[r.id] = true;
      if (syncState.rec[r.id] !== JSON.stringify(r)) { up.push(r); }
    });
    Object.keys(syncState.rec).forEach(function (id) { if (!seen[id]) { del.push(id); } });
    var st = stateJson();
    var jobs = [];
    if (up.length) {
      jobs.push(sb.from('recipes').upsert(up.map(function (r) { return { owner: uid, id: r.id, data: r, updated_at: new Date().toISOString() }; }), { onConflict: 'owner,id' })
        .then(function (res) {
          if (res.error) { throw res.error; }
          up.forEach(function (r) { syncState.rec[r.id] = JSON.stringify(r); });
        }));
    }
    if (del.length) {
      jobs.push(sb.from('recipes').delete().in('id', del).then(function (res) {
        if (res.error) { throw res.error; }
        del.forEach(function (id) { delete syncState.rec[id]; });
      }));
    }
    if (st !== syncState.st) {
      jobs.push(sb.from('app_state').upsert({ owner: uid, config: db.config, plan: db.plan, updated_at: new Date().toISOString() }, { onConflict: 'owner' })
        .then(function (res) {
          if (res.error) { throw res.error; }
          syncState.st = st;
        }));
    }
    return Promise.all(jobs).then(function () { saveSync(); });
  }

  function idNum(id) { var n = parseInt(String(id).replace(/\D/g, ''), 10); return isNaN(n) ? 0 : n; }

  // Download the cloud copy. firstTime: merge with what is on this device. Otherwise the cloud copy replaces synced recipes.
  function pullCloud(firstTime) {
    return Promise.all([
      sb.from('recipes').select('id,data'),
      sb.from('app_state').select('config,plan').maybeSingle()
    ]).then(function (res) {
      if (res[0].error) { throw res[0].error; }
      if (res[1].error) { throw res[1].error; }
      var rows = res[0].data || [];
      var local = {};
      db.recipes.forEach(function (r) { local[r.id] = r; });
      var inCloud = {};
      var fresh = [];
      rows.forEach(function (row) {
        inCloud[row.id] = true;
        if (local[row.id]) {
          // Same recipe on both sides: keep this device's copy only if it has changes not yet uploaded.
          var pending = !firstTime && syncState.rec[row.id] !== JSON.stringify(local[row.id]);
          if (!pending) { var i = db.recipes.indexOf(local[row.id]); db.recipes[i] = row.data; }
        } else { fresh.push(row.data); }
      });
      if (!firstTime) {
        db.recipes = db.recipes.filter(function (r) { return r.sample || inCloud[r.id] || syncState.rec[r.id] === undefined; });
      }
      fresh.sort(function (a, b) { return idNum(b.id) - idNum(a.id); });
      db.recipes = fresh.concat(db.recipes);
      var s = res[1].data;
      if (s && s.config && s.config.cats) {
        db.config = s.config;
        db.plan = s.plan || {};
      }
      db.recipes.forEach(fixTags);
      var rec = {};
      realRecipes().forEach(function (r) { if (inCloud[r.id]) { rec[r.id] = JSON.stringify(r); } });
      // Keep entries for recipes not uploaded yet as unsynced (absent from rec).
      syncState.rec = rec;
      syncState.st = (s && s.config && s.config.cats) ? stateJson() : syncState.st;
      persist();
      saveSync();
    });
  }

  function syncAll(full) {
    if (!sb || !cloud.user) { return Promise.resolve(); }
    if (cloud.busy) { cloud.again = true; return Promise.resolve(); }
    cloud.busy = true;
    setCloudMsg('', false);
    var uid = cloud.user.id;
    var first = syncState.uid !== uid;
    if (first && syncState.uid) {
      // A different account used this device before: drop its copy so recipes don't mix.
      db.recipes = db.recipes.filter(function (r) { return r.sample; });
      db.plan = {};
      db.config = { cats: CATS.slice(), cuisines: CUISINES.slice() };
      syncState.rec = {}; syncState.st = '';
    }
    var p;
    if (first) {
      syncState.uid = uid;
      p = pullCloud(true).then(function () { return pushLocal(); });
    } else if (full) {
      p = pushLocal().then(function () { return pullCloud(false); });
    } else {
      p = pushLocal();
    }
    return p.then(function () {
      cloud.busy = false;
      setCloudMsg('', true);
      if (first || full) { softRerender(); }
    }).catch(function (e) {
      cloud.busy = false;
      setCloudMsg(failMsg(e), false);
    }).then(function () {
      if (cloud.again) { cloud.again = false; cloudChanged(); }
    });
  }

  // Redraw after a download, but never while someone is typing in a form or cooking.
  function softRerender() {
    if (ui.draft || cur.name === 'cook' || cur.name === 'edit' || cur.name === 'import') { return; }
    if (cur.name === 'recipe' && !byId(cur.id)) { location.hash = '#/'; return; }
    rerender();
  }

  function cleanAuthUrl() {
    var h = location.hash || '';
    if (/access_token=|error_description=|refresh_token=/.test(h)) {
      try { history.replaceState(null, '', location.pathname + location.search + '#/'); } catch (e) { /* ignore */ }
      render();
    }
  }

  // Inside the Family Hub app, Google sign-in opens in Chrome and returns through familyhub://spotify
  // (an https page with an Open Recipes button, which links to the Hub's familyhub://spotify address). The Hub app stores the result for us to pick up.
  var IN_HUB = !!(window.HubApp && window.HubApp.openUrl && window.HubApp.takeSpotifyCallback);
  var PEND_KEY = 'recipeapp.authpending';
  var HUB_RETURN = 'https://risto74.github.io/Recipes/auth-return.html';

  function hubSignIn() {
    sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: HUB_RETURN, skipBrowserRedirect: true } }).then(function (r) {
      if (r.error || !r.data || !r.data.url) { setCloudMsg(r.error ? r.error.message : 'could not start sign-in', false); return; }
      try { localStorage.setItem(PEND_KEY, String(Date.now())); } catch (e) { /* ignore */ }
      window.HubApp.openUrl(r.data.url);
    });
  }

  function authPending() {
    var t = 0;
    try { t = parseInt(localStorage.getItem(PEND_KEY), 10) || 0; } catch (e) { t = 0; }
    return t && Date.now() - t < 10 * 60 * 1000;
  }

  function hubCallback() {
    if (!IN_HUB || !sb || !authPending()) { return; }
    var o = null;
    try { var raw = window.HubApp.takeSpotifyCallback(); if (!raw) { return; } o = JSON.parse(raw); } catch (e) { return; }
    try { localStorage.removeItem(PEND_KEY); } catch (e2) { /* ignore */ }
    if (o.error || !o.code) { setCloudMsg(o.error || 'sign-in did not finish. Try again.', false); if (cur.name === 'settings') { rerender(); } return; }
    sb.auth.exchangeCodeForSession(o.code).then(function (r) {
      if (r.error) { setCloudMsg(r.error.message, false); }
      if (cur.name === 'settings') { rerender(); }
    });
  }

  function initCloud() {
    if (!window.supabase || !window.supabase.createClient) { return; }
    try {
      sb = IN_HUB ? window.supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: false } }) : window.supabase.createClient(SB_URL, SB_KEY);
    } catch (e) { sb = null; return; }
    sb.auth.onAuthStateChange(function (ev, session) {
      var was = cloud.user ? cloud.user.id : null;
      cloud.user = session ? session.user : null;
      var now = cloud.user ? cloud.user.id : null;
      if (now && now !== was) { setTimeout(function () { syncAll(true).then(function () { if (cur.name === 'settings') { rerender(); } }); }, 0); }
      else if (!now && was) { setTimeout(function () { if (cur.name === 'settings') { rerender(); } }, 0); }
    });
    if (IN_HUB) { window.onSpotifyCb = hubCallback; }
    sb.auth.getSession().then(function () { cleanAuthUrl(); hubCallback(); if (cur.name === 'settings') { rerender(); } });
  }

  function accountPanel() {
    var body;
    if (!sb) {
      body = '<p class="note" id="syncstat">' + esc(syncText()) + '</p>';
    } else if (!cloud.user) {
      body = '<p class="note">Sign in to keep your recipes, lists and meal plan the same on every device. Recipes already on this device are uploaded the first time.</p>' +
        '<div class="row"><button class="btn primary" data-act="sign-in">Sign in with Google</button></div><p class="note" id="syncstat">' + esc(syncText()) + '</p>';
    } else {
      body = '<p class="note">Signed in as <strong>' + esc(cloud.user.email || '') + '</strong></p><p class="note" id="syncstat">' + esc(syncText()) + '</p>' +
        '<div class="row"><button class="btn outline" data-act="sync-now">Sync now</button><button class="btn" data-act="sign-out">Sign out</button></div>';
    }
    return '<section class="panel"><h2>Account and sync</h2>' + body + '</section>';
  }

  // The Family Hub app calls this when the Home button is pressed.
  window.hubHome = function () { location.href = HUB_URL; };

  window.addEventListener('hashchange', function () { ui.fsheet = false; ui.cookSheet = false; render(); });
  window.addEventListener('pageshow', function () { if (cur.name === 'cook') { wakeOn(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && cur.name === 'cook') { wakeOff(); wakeOn(); } });

  // Test hook: not used by the page.
  window.__recipeApp = {
    bulk: function () { return bulk; },
    parseText: parseText, parseIngredientLine: parseIngredientLine, timerSecs: timerSecs, timerList: timerList, groupHead: groupHead, splitStepTitle: splitStepTitle,
    fmtQty: fmtQty, moveRow: moveRow, ui: ui, db: function () { return db; }, setPhotoResizer: function (f) { photoResizer = f; }
  };

  render();
  initCloud();
  window.addEventListener('online', function () { syncAll(true); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { hubCallback(); } if (!document.hidden && cloud.user) { syncAll(true); } });
})();
