// Supabase Edge Function: USDA FoodData Central lookups for signed-in users.
// Needs one secret: USDA_API_KEY.
// POST {"q": "cheddar"}            -> search results (per 100 g)
// POST {"q": "cheddar", "branded": true} -> search brand-name (Branded) foods instead of Foundation and SR Legacy
// POST {"fdcId": 123}              -> household measures for one food
// POST {"fdcIds": [123, 456]}      -> per 100 g nutrients for up to 20 foods in one request
// POST {"shots": [{"d": base64, "m": "image/jpeg"}, ...]} -> recipe read from screenshots (needs GEMINI_API_KEY; optional GEMINI_MODEL)
// POST {"names": ["all-purpose flour", "large eggs"]} -> best USDA match for each ingredient
// POST {"text": "pasted recipe text"} -> recipe read from messy pasted text (needs GEMINI_API_KEY)
// POST {"estimate": [{"n": "baby bok choy", "u": ""}]} -> typical grams of ONE unit of each (needs GEMINI_API_KEY)

const ALLOWED_ORIGIN = 'https://risto74.github.io';
const cors: any = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Vary': 'Origin',
};
const SHOT_PROMPT = 'These images are screenshots of ONE recipe, in order (for example from a video or social media post). ' +
  'Read only text that is visible in them. Combine them into one recipe. Do not invent amounts, ingredients or steps. ' +
  'If something is cut off or unreadable, leave it out and describe it in "unclear". Ignore app buttons, usernames, comments and ads. ' +
  'Keep each step as one short sentence or two, in order, without step numbers. Keep amounts as shown, like "1 cup flour". ' +
  'Return only JSON with these keys: "title" (string, empty if not shown), "servings" (number or null), "minutes" (total minutes, number or null), ' +
  '"ingredients" (array of strings), "steps" (array of strings), "unclear" (array of short strings).';

const TEXT_PROMPT = 'The text below is a recipe that was copied from a web page, a note or a message, so it may be messy: run-together words, ads, comments, ' +
  'page menus, or ingredients and steps mixed together. Read only what the text says. Do not invent amounts, ingredients or steps. ' +
  'Leave out ads, comments, navigation and unrelated text. If something is unclear or cut off, leave it out and describe it in "unclear". ' +
  'Keep each step as one or two short sentences, in order, without step numbers. Keep amounts as written, like "1 cup flour". ' +
  'Return only JSON with these keys: "title" (string, empty if not shown), "servings" (number or null), "minutes" (total minutes, number or null), ' +
  '"ingredients" (array of strings), "steps" (array of strings), "unclear" (array of short strings).\n\nTEXT:\n';

function cleanShotRecipe(o: any) {
  if (!o || typeof o !== 'object') return null;
  const strs = (a: any, max: number) => (Array.isArray(a) ? a : []).map((x: any) => String(x == null ? '' : x).trim().slice(0, 400)).filter((x: string) => x).slice(0, max);
  const ingredients = strs(o.ingredients, 80);
  const steps = strs(o.steps, 80);
  if (!ingredients.length && !steps.length) return null;
  const n = (v: any) => { const x = parseInt(String(v == null ? '' : v), 10); return x > 0 && x < 10000 ? x : 0; };
  return { title: String(o.title || '').trim().slice(0, 150), servings: n(o.servings) || 4, minutes: n(o.minutes), ingredients, steps, unclear: strs(o.unclear, 20) };
}

function reply(body: any, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

// USDA nutrient numbers: 208 energy (kcal), 269 total sugars, 205 carbohydrate, 203 protein, 204 fat, 291 fiber, 307 sodium, 606 saturated fat.
const WANTED: any = { '208': 'kcal', '269': 'sugars', '205': 'carbs', '203': 'protein', '204': 'fat', '291': 'fiber', '307': 'sodium', '606': 'satfat' };

function pick(food: any) {
  const per100g: any = { kcal: null, sugars: null, carbs: null, protein: null, fat: null, fiber: null, sodium: null, satfat: null };
  let energy: any = null;
  const list = Array.isArray(food.foodNutrients) ? food.foodNutrients : [];
  for (const n of list) {
    // Search results, the short food list and the full food record each name their fields a little differently.
    const value = typeof n.value === 'number' ? n.value : (typeof n.amount === 'number' ? n.amount : null);
    if (value === null) continue;
    const nut = n.nutrient && typeof n.nutrient === 'object' ? n.nutrient : {};
    const unit = String(n.unitName || nut.unitName || '').toLowerCase();
    const nm = String(n.nutrientName || n.name || nut.name || '').toLowerCase();
    const numRaw = n.nutrientNumber != null ? n.nutrientNumber : (n.number != null ? n.number : (nut.number != null ? nut.number : ''));
    // Some Foundation foods have no number 208. Their energy is listed as "Energy (Atwater ... Factors)" in kcal.
    if (unit === 'kcal' && nm.indexOf('energy') === 0) {
      if (energy === null || String(numRaw) === '208') energy = value;
    }
    const num = String(numRaw).split('.')[0];
    const key = WANTED[num];
    if (!key || key === 'kcal') continue;
    if (per100g[key] === null) per100g[key] = value;
  }
  per100g.kcal = energy;
  per100g.kcalCalculated = false;
  if (per100g.kcal === null && per100g.protein !== null && per100g.carbs !== null && per100g.fat !== null) {
    per100g.kcal = Math.round((4 * per100g.protein + 4 * per100g.carbs + 9 * per100g.fat) * 10) / 10;
    per100g.kcalCalculated = true;
  }
  const out: any = { fdcId: food.fdcId, name: food.description, type: food.dataType, per100g };
  // Brand-name foods carry the company name.
  if (food.brandOwner || food.brandName) out.brand = String(food.brandName || food.brandOwner).slice(0, 60);
  return out;
}

function portionsOf(food: any) {
  const list = Array.isArray(food.foodPortions) ? food.foodPortions : [];
  const out: any[] = [];
  for (const p of list) {
    if (typeof p.gramWeight !== 'number' || p.gramWeight <= 0) continue;
    const unit = p.measureUnit && p.measureUnit.name && String(p.measureUnit.name).toLowerCase() !== 'undetermined' ? String(p.measureUnit.name) : '';
    // RACC is a labeling reference amount, not a household measure.
    if (unit.toUpperCase() === 'RACC') continue;
    const label = [p.portionDescription, unit, p.modifier].filter((x: any) => x && String(x).trim()).join(' ').trim();
    out.push({ label: label || 'serving', amount: typeof p.amount === 'number' && p.amount > 0 ? p.amount : 1, grams: p.gramWeight });
  }
  // Brand-name foods have one label serving instead of a list of measures. Use it only when it is given in grams.
  if (!out.length && typeof food.servingSize === 'number' && food.servingSize > 0 && String(food.servingSizeUnit || '').toLowerCase() === 'g') {
    const hh = String(food.householdServingFullText || '').trim().slice(0, 60);
    out.push({ label: hh ? 'serving (' + hh + ')' : 'serving', amount: 1, grams: food.servingSize });
  }
  return out;
}

// ---------- ingredient matching ----------
const FILLER = ['fresh', 'freshly', 'chopped', 'minced', 'diced', 'sliced', 'grated', 'shredded', 'crushed', 'ground', 'large', 'medium', 'small',
  'boneless', 'skinless', 'divided', 'taste', 'optional', 'finely', 'roughly', 'thinly', 'peeled', 'cut', 'into', 'pieces', 'cubes', 'inch', 'for', 'serving',
  'chunk', 'strip', 'wedge', 'in', 'with', 'without', 'plus', 'more', 'extra', 'packed', 'cooked', 'uncooked', 'room', 'temperature', 'softened', 'melted', 'about', 'or', 'and', 'of', 'the', 'a', 'to'];

function stem(w: string) {
  if (w === 'leaves') return 'leaf';
  if (w === 'chunks') return 'chunk';
  if (w.length > 4 && w.slice(-3) === 'ies') return w.slice(0, -3) + 'y';
  if (w.length > 4 && w.slice(-3) === 'oes') return w.slice(0, -2);
  if (w.length > 3 && w.slice(-1) === 's' && w.slice(-2) !== 'ss') return w.slice(0, -1);
  return w;
}
function tokens(s: string, dropFiller: boolean, keepParens?: boolean) {
  const out: string[] = [];
  String(s).toLowerCase().replace(keepParens ? /[()]/g : /\([^)]*\)/g, ' ').split(/[^a-z]+/).forEach((w) => {
    if (!w) return;
    if (dropFiller && FILLER.indexOf(w) >= 0) return;
    out.push(stem(w));
  });
  return out;
}

// Count and measure words that describe the amount, not the food ("garlic cloves", "2 cans tomatoes").
const UNITS = ['clove', 'slice', 'stalk', 'sprig', 'bunch', 'head', 'can', 'cup', 'tablespoon', 'teaspoon', 'tbsp', 'tsp', 'pinch', 'dash', 'piece', 'stick', 'package', 'pkg', 'handful', 'fillet', 'filet'];
// Processed or prepared forms. Penalized unless the ingredient itself says so.
const PROCESSED = ['substitute', 'imitation', 'powder', 'dried', 'dehydrated', 'canned', 'babyfood', 'breaded', 'battered', 'fried', 'mix', 'flavored', 'flavor', 'sweetened',
  'frozen', 'prepackaged', 'deli', 'roll', 'roasted', 'cooked', 'microwaved', 'instant', 'tender', 'reduced', 'hydrolyzed', 'sliced', 'nonfat', 'lowfat', 'low',
  'light', 'rising', 'sauteed', 'boiled', 'steamed', 'baked', 'grilled', 'blueberry', 'strawberry', 'vanilla', 'peach', 'cherry', 'raspberry', 'gelatinized', 'flour', 'dry', 'cubed', 'granulated', 'concentrate', 'condensed'];

// Dried herbs and spices live under "Spices, ..." in SR Legacy.
const SPICES = ['cumin', 'coriander', 'oregano', 'clove', 'bay', 'paprika', 'cinnamon', 'nutmeg', 'turmeric', 'thyme', 'rosemary', 'sage', 'basil', 'cayenne', 'allspice', 'cardamom', 'fennel', 'ginger', 'mustard', 'pepper', 'marjoram', 'tarragon', 'dill', 'parsley', 'mace', 'saffron', 'fenugreek', 'anise', 'chili'];
const SPICE_FORM = ['ground', 'dried', 'powder', 'powdered', 'dry', 'whole'];
const REGION = ['mexican', 'italian', 'greek', 'turkish', 'french', 'indian', 'asian', 'thai', 'chinese', 'spanish', 'smoked'];
// Words that say what kind of food it is. A food of another kind is a wrong match ("Cheese, Mexican blend" for oregano).
const KIND = ['cheese', 'oil', 'sauce', 'soup', 'juice', 'milk', 'butter', 'cream', 'broth', 'stock', 'vinegar', 'candy', 'cake', 'cookie', 'bread', 'yogurt', 'beverage', 'drink'];
function isSpice(raw: string) {
  const t0 = tokens(raw, true).filter((w) => REGION.indexOf(w) < 0);
  const t1 = t0.filter((w) => UNITS.indexOf(w) < 0);
  const t = t1.length ? t1 : t0;
  const all = tokens(raw, false);
  if (!t.length || all.indexOf('fresh') >= 0 || all.indexOf('sprig') >= 0 || all.indexOf('bunch') >= 0 || t.indexOf('garlic') >= 0) return false;
  // "black pepper" and "ground cumin" are spices; "bell pepper" and "pepper jack" are not.
  if (t.some((w) => ['bell', 'jack', 'jalapeno', 'chipotle', 'banana', 'sweet', 'roasted', 'green', 'red', 'poblano', 'serrano'].indexOf(w) >= 0) && t.indexOf('black') < 0) return false;
  const hasSpice = all.some((w) => SPICES.indexOf(w) >= 0);
  const onlySpiceWords = t.every((w) => SPICES.indexOf(w) >= 0 || ['leaf', 'black', 'white', 'seed', 'whole'].indexOf(w) >= 0);
  const form = all.some((w) => ['ground', 'dried', 'powder', 'powdered', 'dry'].indexOf(w) >= 0);
  return hasSpice && (onlySpiceWords || form) && !all.some((w) => ['beef', 'pork', 'chicken', 'turkey', 'lamb', 'sauce', 'paste', 'sausage'].indexOf(w) >= 0);
}

function nameTokens(raw: string) {
  let t = tokens(raw, true);
  if (isSpice(raw)) t = t.filter((w) => REGION.indexOf(w) < 0 && SPICE_FORM.indexOf(w) < 0);
  if (t.indexOf('broth') >= 0 || t.indexOf('stock') >= 0) t = t.filter((w) => w !== 'bone');
  // "Skin on" and "bone in" describe the cut, not a food part to search for.
  if (/\b(skin|bone)[\s-]*(on|in)\b/i.test(raw)) {
    const keep = t.filter((w) => ['skin', 'bone', 'on'].indexOf(w) < 0);
    if (keep.length) t = keep;
  }
  const noUnits = t.filter((w) => UNITS.indexOf(w) < 0);
  return noUnits.length ? noUnits : t;
}

function scoreFood(nameToks: string[], rawToks: string[], food: any, spice?: boolean) {
  const d = tokens(food.name, false, true);
  let hit = 0;
  const pos: number[] = [];
  nameToks.forEach((t) => { const i = d.indexOf(t); if (i >= 0) { hit++; pos.push(i); } });
  const overlap = nameToks.length ? hit / nameToks.length : 0;
  const extra = Math.max(0, d.length - nameToks.length);
  // USDA reorders names ("Oil, olive" not "olive oil"), so reward matched words that sit close together near the start.
  const span = pos.length ? Math.max.apply(null, pos) - Math.min.apply(null, pos) + 1 : 0;
  const compact = span ? hit / span : 0;
  const first = tokens(String(food.name).split(',')[0], false);
  const lead = nameToks.some((t) => first.indexOf(t) >= 0) ? 0.1 : 0;
  const firstIsName = first.length > 0 && first.every((t) => nameToks.indexOf(t) >= 0);
  const exact = firstIsName && first.length === nameToks.length ? 0.15 : 0;
  const raw = d.indexOf('raw') >= 0 ? 0.08 : 0;
  const whole = d.indexOf('whole') >= 0 && rawToks.indexOf('whole') < 0 ? 0.06 : 0;
  const plain = d.indexOf('plain') >= 0 && rawToks.indexOf('plain') < 0 ? 0.06 : 0;
  let penalties = PROCESSED.filter((w) => d.indexOf(w) >= 0 && rawToks.indexOf(w) < 0).length;
  // A part of the food ("Egg, white" or "Egg, yolk") when the ingredient is the whole food.
  if (firstIsName && (d.indexOf('white') >= 0 || d.indexOf('yolk') >= 0) && rawToks.indexOf('white') < 0 && rawToks.indexOf('yolk') < 0) penalties++;
  // Brand names are written in capitals ("CHOBANI", "QUAKER").
  if (/\b[A-Z]{4,}\b/.test(String(food.name).replace(/USDA/g, ''))) penalties++;
  // Another kind of food than the ingredient ("Cheese" for an herb, "Beef, ribs" for broth).
  const kindMiss = KIND.filter((w) => (d.indexOf(w) >= 0 && rawToks.indexOf(w) < 0) || (nameToks.indexOf(w) >= 0 && d.indexOf(w) < 0)).length;
  penalties += kindMiss * 2;
  // The skin alone ("Chicken, skin ...") when the ingredient is the whole piece ("thighs, skin on").
  const seg2 = String(food.name).split(',')[1];
  const seg2t = seg2 ? tokens(seg2, false) : [];
  if (seg2t[0] === 'skin' && nameToks.indexOf('skin') < 0) penalties += 2;
  // "Skin on" wants meat and skin. "Skinless" wants meat only.
  const skinOn = rawToks.indexOf('skin') >= 0 && rawToks.indexOf('on') >= 0;
  const skinless = rawToks.indexOf('skinless') >= 0;
  const meatSkin = d.indexOf('meat') >= 0 && d.indexOf('skin') >= 0 && d.indexOf('only') < 0;
  const meatOnly = d.indexOf('meat') >= 0 && d.indexOf('only') >= 0;
  const skinBonus = (skinOn && meatSkin ? 0.2 : 0) + (skinless && meatOnly ? 0.2 : 0);
  // Broth and stock: want the liquid, not dry cubes or granules.
  const liquid = nameToks.indexOf('broth') >= 0 || nameToks.indexOf('stock') >= 0;
  const liquidBonus = liquid ? (d.indexOf('ready') >= 0 || d.indexOf('prepared') >= 0 ? 0.3 : 0) : 0;
  if (liquid && d.indexOf('canned') >= 0 && rawToks.indexOf('canned') < 0) penalties = Math.max(0, penalties - 1);
  // Dried herbs and spices are filed as "Spices, ...".
  const spiceBonus = spice ? (String(food.name).toLowerCase().indexOf('spices') === 0 ? 0.4 : -0.2) : 0;
  if (spice) penalties = Math.max(0, penalties - PROCESSED.filter((w) => ['dried', 'powder', 'ground'].indexOf(w) >= 0 && d.indexOf(w) >= 0).length);
  // SR Legacy foods have the most household measures, so prefer them on ties.
  const bonus = food.type === 'SR Legacy' ? 0.08 : 0;
  return {
    overlap, compact, penalties,
    score: overlap + 0.3 * compact + lead + (firstIsName ? 0.1 : 0) + exact + raw + whole + plain + bonus + spiceBonus + liquidBonus + skinBonus - 0.01 * extra - 0.15 * penalties,
  };
}

async function usdaSearch(key: string, query: string, dataType: string, pageSize: number) {
  const r = await fetch('https://api.nal.usda.gov/fdc/v1/foods/search?' + new URLSearchParams({ api_key: key, query, dataType, pageSize: String(pageSize) }).toString());
  if (r.status === 429) throw new Error('RATE');
  if (!r.ok) throw new Error('USDA ' + r.status);
  const j = await r.json();
  return Array.isArray(j.foods) ? j.foods.map(pick) : [];
}
async function usdaDetails(key: string, fdcId: number) {
  const r = await fetch('https://api.nal.usda.gov/fdc/v1/food/' + fdcId + '?' + new URLSearchParams({ api_key: key }).toString());
  if (r.status === 429) throw new Error('RATE');
  if (!r.ok) throw new Error('USDA ' + r.status);
  return await r.json();
}
async function usdaMany(key: string, ids: number[]) {
  const r = await fetch('https://api.nal.usda.gov/fdc/v1/foods?' + new URLSearchParams({ api_key: key, fdcIds: ids.join(','), format: 'abridged' }).toString());
  if (r.status === 429) throw new Error('RATE');
  if (!r.ok) throw new Error('USDA ' + r.status);
  const j = await r.json();
  return Array.isArray(j) ? j.map(pick) : [];
}

async function matchOne(key: string, raw: string) {
  const nameToks = nameTokens(raw);
  const rawToks = tokens(raw, false);
  const spice = isSpice(raw);
  const query = (spice ? 'spices ' : '') + nameToks.join(' ');
  if (!query) return { name: raw, query, flagged: true, chosen: null, alts: [] };
  // Ingredients are usually raw, so also look for the raw version ("egg raw" finds "Egg, whole, raw, fresh").
  const wantRaw = !spice && ['raw', 'cooked', 'uncooked', 'roasted', 'baked', 'fried', 'boiled', 'canned', 'dried'].every((w) => rawToks.indexOf(w) < 0);
  const jobs = [usdaSearch(key, query, 'SR Legacy', 12), usdaSearch(key, query, 'Foundation', 5)];
  if (wantRaw) jobs.push(usdaSearch(key, query + ' raw', 'SR Legacy', 8));
  const found = await Promise.all(jobs);
  const seen: any = {};
  const all: any[] = [];
  found.forEach((list: any[]) => list.forEach((f: any) => { if (!seen[f.fdcId]) { seen[f.fdcId] = true; all.push(f); } }));
  const pool = all.map((f: any) => ({ f, s: scoreFood(nameToks, rawToks, f, spice) }));
  pool.sort((a: any, b: any) => b.s.score - a.s.score);
  if (!pool.length) return { name: raw, query, flagged: true, chosen: null, alts: [] };
  const top = pool[0];
  let portions: any[] = [];
  try { portions = portionsOf(await usdaDetails(key, top.f.fdcId)); } catch (e) { if (String(e && e.message) === 'RATE') throw e; }
  return {
    name: raw, query,
    flagged: top.s.overlap < 1 || top.s.penalties > 0 || top.s.compact < 0.6,
    chosen: { ...top.f, portions },
    alts: pool.slice(1, 5).map((x: any) => x.f),
  };
}

// ---------- web link import (reads the recipe data a page embeds) ----------
function decodeHtml(t: string) {
  const map: any = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '-', mdash: '-', frac12: '1/2', frac14: '1/4', frac34: '3/4', deg: '°' };
  return String(t == null ? '' : t)
    .replace(/&#x([0-9a-f]+);/gi, (_m, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch (_e) { return ' '; } })
    .replace(/&#(\d+);/g, (_m, d) => { try { return String.fromCodePoint(parseInt(d, 10)); } catch (_e) { return ' '; } })
    .replace(/&([a-z0-9]+);/gi, (m, n) => (map[n.toLowerCase()] !== undefined ? map[n.toLowerCase()] : m));
}
function cleanText(t: any) {
  return decodeHtml(String(t == null ? '' : t).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}
function isoMinutes(d: any) {
  const m = String(d || '').match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/i);
  if (!m) return 0;
  return (parseInt(m[1] || '0', 10) * 1440) + (parseInt(m[2] || '0', 10) * 60) + parseInt(m[3] || '0', 10);
}
function typeHas(n: any, want: string) {
  const t = n && n['@type'];
  return Array.isArray(t) ? t.some((x: any) => String(x).toLowerCase() === want) : String(t || '').toLowerCase() === want;
}
function findRecipe(node: any, depth: number): any {
  if (!node || depth > 6) return null;
  if (Array.isArray(node)) { for (const x of node) { const r = findRecipe(x, depth + 1); if (r) return r; } return null; }
  if (typeof node !== 'object') return null;
  if (typeHas(node, 'recipe')) return node;
  if (node['@graph']) return findRecipe(node['@graph'], depth + 1);
  for (const k of Object.keys(node)) { if (typeof node[k] === 'object') { const r = findRecipe(node[k], depth + 1); if (r) return r; } }
  return null;
}
function firstImage(im: any): string {
  if (!im) return '';
  if (typeof im === 'string') return im;
  if (Array.isArray(im)) { for (const x of im) { const u = firstImage(x); if (u) return u; } return ''; }
  if (typeof im === 'object') return firstImage(im.url || im.contentUrl || '');
  return '';
}
function stepList(ins: any): string[] {
  const out: string[] = [];
  const walk = (x: any) => {
    if (x == null) return;
    if (typeof x === 'string') {
      const t = cleanText(x);
      if (t) out.push(t);
      return;
    }
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (typeof x === 'object') {
      if (typeHas(x, 'howtosection') || x.itemListElement) {
        const name = cleanText(x.name || '');
        if (name) out.push('# ' + name);
        walk(x.itemListElement);
        return;
      }
      const t = cleanText(x.text || x.name || '');
      if (t) out.push(t);
    }
  };
  if (typeof ins === 'string' && /<li|<p|<br/i.test(ins)) {
    ins.split(/<\/li>|<\/p>|<br\s*\/?>/i).forEach((p) => { const t = cleanText(p); if (t) out.push(t); });
  } else if (typeof ins === 'string') {
    ins.split(/\r?\n/).forEach((p) => { const t = cleanText(p); if (t) out.push(t); });
  } else { walk(ins); }
  return out;
}
function yieldNumber(y: any) {
  const arr = Array.isArray(y) ? y : [y];
  for (const v of arr) { const m = String(v == null ? '' : v).match(/\d+/); if (m) return parseInt(m[0], 10); }
  return 0;
}
function textList(v: any): string[] {
  const arr = Array.isArray(v) ? v : (v ? [v] : []);
  return arr.map((x) => cleanText(typeof x === 'object' ? (x.name || '') : x)).filter(Boolean);
}
function extractRecipe(html: string) {
  const re = /<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    let data: any;
    try { data = JSON.parse(m[1].trim().replace(/^﻿/, '')); } catch (_e) { continue; }
    const r = findRecipe(data, 0);
    if (!r) continue;
    const ing = (Array.isArray(r.recipeIngredient) ? r.recipeIngredient : (r.recipeIngredient ? [r.recipeIngredient] : [])).map(cleanText).filter(Boolean);
    const steps = stepList(r.recipeInstructions);
    if (!ing.length && !steps.length) continue;
    const prep = isoMinutes(r.prepTime);
    const cook = isoMinutes(r.cookTime);
    const total = isoMinutes(r.totalTime);
    return {
      title: cleanText(r.name || ''),
      servings: yieldNumber(r.recipeYield),
      minutes: total || (prep + cook),
      ingredients: ing,
      steps,
      image: firstImage(r.image),
      cuisine: textList(r.recipeCuisine)[0] || '',
      category: textList(r.recipeCategory),
    };
  }
  return null;
}
function blockedHost(h: string) {
  h = h.toLowerCase().replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || h.endsWith('.localhost')) return true;
  if (h.indexOf(':') >= 0) return true; // IPv6 literals
  const ip = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (ip) {
    const a = +ip[1], b = +ip[2];
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  return h.indexOf('.') < 0;
}
async function fetchPage(url: string) {
  let u = url;
  for (let hop = 0; hop < 5; hop++) {
    let parsed: URL;
    try { parsed = new URL(u); } catch (_e) { throw new Error('BADURL'); }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('BADURL');
    if (parsed.username || parsed.password || blockedHost(parsed.hostname)) throw new Error('BADURL');
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 10000);
    let r: Response;
    try {
      r = await fetch(parsed.toString(), { redirect: 'manual', signal: ctl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PersonalRecipeApp/1.0)', Accept: 'text/html,application/xhtml+xml' } });
    } catch (_e) { clearTimeout(timer); throw new Error('FETCH'); }
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
      clearTimeout(timer);
      u = new URL(r.headers.get('location') as string, parsed).toString();
      continue;
    }
    if (!r.ok) { clearTimeout(timer); throw new Error('HTTP' + r.status); }
    const ct = String(r.headers.get('content-type') || '');
    if (ct && ct.indexOf('html') < 0 && ct.indexOf('xml') < 0) { clearTimeout(timer); throw new Error('NOTHTML'); }
    const reader = r.body ? r.body.getReader() : null;
    const chunks: Uint8Array[] = [];
    let size = 0;
    if (reader) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 3000000) { try { await reader.cancel(); } catch (_e) { /* ignore */ } break; }
        chunks.push(value);
      }
    }
    clearTimeout(timer);
    const all = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
    let off = 0;
    for (const c of chunks) { all.set(c, off); off += c.length; }
    return { html: new TextDecoder('utf-8').decode(all), final: parsed.toString() };
  }
  throw new Error('REDIRECTS');
}

async function inBatches(items: string[], size: number, fn: (x: string) => Promise<any>) {
  const out: any[] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(...(await Promise.all(items.slice(i, i + size).map(fn))));
  }
  return out;
}

const photoCache = new Map<string, { exp: number; photos: any[] }>();

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return reply({ error: 'Use POST' }, 405);

  // Only signed-in users. Ask Supabase Auth who the caller is.
  const auth = req.headers.get('authorization') || '';
  const apikey = req.headers.get('apikey') || '';
  const base = Deno.env.get('SUPABASE_URL') || '';
  if (!auth || !apikey || !base) return reply({ error: 'Not signed in' }, 401);
  const who = await fetch(base + '/auth/v1/user', { headers: { Authorization: auth, apikey } });
  if (!who.ok) return reply({ error: 'Not signed in' }, 401);
  let uid = '';
  try { uid = String((await who.json()).id || ''); } catch (_e) { uid = ''; }

  let q = '';
  let fdcId = 0;
  let fdcIds: number[] = [];
  let names: string[] = [];
  let est: any[] = [];
  let link = '';
  let photoQ = '';
  let saveId = 0;
  let saveRid = '';
  let shots: any[] = [];
  let ptext = '';
  let branded = false;
  try {
    const b = await req.json();
    if (typeof b.text === 'string') ptext = b.text.trim().slice(0, 20000);
    if (Array.isArray(b.shots)) shots = b.shots.slice(0, 8);
    q = String(b.q || '').trim().slice(0, 120);
    branded = b.branded === true;
    fdcId = parseInt(String(b.fdcId || ''), 10) || 0;
    if (Array.isArray(b.fdcIds)) fdcIds = b.fdcIds.map((x: any) => parseInt(String(x), 10)).filter((x: number) => x > 0).slice(0, 20);
    link = String(b.url || '').trim().slice(0, 600);
    photoQ = String(b.photo || '').trim().slice(0, 100);
    if (b.photoSave) { saveId = parseInt(String(b.photoSave.id || ''), 10) || 0; saveRid = String(b.photoSave.rid || ''); }
    if (Array.isArray(b.names)) names = b.names.map((x: any) => String(x).trim().slice(0, 120)).filter((x: string) => x).slice(0, 30);
    if (Array.isArray(b.estimate)) est = b.estimate.slice(0, 20).map((x: any) => ({ n: String((x && x.n) || '').trim().slice(0, 120), u: String((x && x.u) || '').trim().slice(0, 40) })).filter((x: any) => x.n);
  } catch (_e) { /* fall through */ }
  if (shots.length) {
    const gk = Deno.env.get('GEMINI_API_KEY');
    if (!gk) return reply({ error: 'Screenshot reading is not set up yet (Gemini key missing on the server).' }, 500);
    const parts: any[] = [{ text: SHOT_PROMPT }];
    let total = 0;
    for (const sh of shots) {
      const d = String(sh && sh.d || '');
      const m = String(sh && sh.m || '').toLowerCase();
      if (!d || ['image/jpeg', 'image/png', 'image/webp'].indexOf(m) < 0 || !/^[A-Za-z0-9+/=]+$/.test(d)) return reply({ error: 'One of the images could not be used.' }, 400);
      total += d.length;
      if (total > 12 * 1024 * 1024) return reply({ error: 'The screenshots are too large together. Use fewer.' }, 413);
      parts.push({ inline_data: { mime_type: m, data: d } });
    }
    const model = (Deno.env.get('GEMINI_MODEL') || 'gemini-3.6-flash').replace(/[^A-Za-z0-9._-]/g, '');
    const ac = new AbortController();
    const to = setTimeout(() => ac.abort(), 55000);
    try {
      const gr = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gk },
        body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }),
        signal: ac.signal,
      });
      if (gr.status === 429) return reply({ error: 'The reading service is busy or the free limit was reached. Try again later.' }, 429);
      if (!gr.ok) return reply({ error: 'The reading service answered with an error (' + gr.status + ').' }, 502);
      const gj = await gr.json();
      const cand = gj && Array.isArray(gj.candidates) ? gj.candidates[0] : null;
      const txt = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts.map((x: any) => String(x.text || '')).join('') : '';
      if (!txt) return reply({ error: 'Nothing could be read from those images.' }, 422);
      let obj: any = null;
      try { obj = JSON.parse(txt.replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim()); } catch (_e) { obj = null; }
      const rec = cleanShotRecipe(obj);
      if (!rec) return reply({ error: 'No recipe could be found in those images.' }, 422);
      return reply({ recipe: rec });
    } catch (e) {
      if (e && (e as any).name === 'AbortError') return reply({ error: 'Reading the screenshots took too long. Try fewer images.' }, 504);
      return reply({ error: 'Could not read the screenshots. Try again.' }, 502);
    } finally { clearTimeout(to); }
  }
  if (ptext) {
    const gk = Deno.env.get('GEMINI_API_KEY');
    if (!gk) return reply({ error: 'Reading text with AI is not set up yet (Gemini key missing on the server).' }, 500);
    const model = (Deno.env.get('GEMINI_MODEL') || 'gemini-3.6-flash').replace(/[^A-Za-z0-9._-]/g, '');
    const ac = new AbortController();
    const to = setTimeout(() => ac.abort(), 40000);
    try {
      const gr = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gk },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: TEXT_PROMPT + ptext }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }),
        signal: ac.signal,
      });
      if (gr.status === 429) return reply({ error: 'The reading service is busy or the free limit was reached. Try again later.' }, 429);
      if (!gr.ok) return reply({ error: 'The reading service answered with an error (' + gr.status + ').' }, 502);
      const gj = await gr.json();
      const cand = gj && Array.isArray(gj.candidates) ? gj.candidates[0] : null;
      const txt = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts.map((x: any) => String(x.text || '')).join('') : '';
      let obj: any = null;
      try { obj = JSON.parse(txt.replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim()); } catch (_e) { obj = null; }
      const rec = cleanShotRecipe(obj);
      if (!rec) return reply({ error: 'No recipe could be found in that text.' }, 422);
      return reply({ recipe: rec });
    } catch (e) {
      if (e && (e as any).name === 'AbortError') return reply({ error: 'Reading the text took too long. Try a shorter text.' }, 504);
      return reply({ error: 'Could not read the text. Try again.' }, 502);
    } finally { clearTimeout(to); }
  }
  if (est.length) {
    const gk = Deno.env.get('GEMINI_API_KEY');
    if (!gk) return reply({ error: 'Weight estimates are not set up yet (Gemini key missing on the server).' }, 500);
    const lines = est.map((e: any, i: number) => i + ': ' + (e.u ? e.u + ' of ' : '') + e.n).join('\n');
    const prompt = 'For each numbered ingredient line, give the typical weight in grams of ONE of the thing named, as it is bought or used in home cooking ' +
      '(one piece, one stalk, one pack, one can, and so on). Use the ready-to-use edible weight for produce and the package weight for packs and cans. ' +
      'If you are not sure, use null. Return only JSON like {"items":[{"i":0,"grams":85}]}.\n' + lines;
    const model = (Deno.env.get('GEMINI_MODEL') || 'gemini-3.6-flash').replace(/[^A-Za-z0-9._-]/g, '');
    const ac = new AbortController();
    const to = setTimeout(() => ac.abort(), 25000);
    try {
      const gr = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gk },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }),
        signal: ac.signal,
      });
      if (gr.status === 429) return reply({ error: 'The estimate service is busy or the free limit was reached. Try again later.' }, 429);
      if (!gr.ok) return reply({ error: 'The estimate service answered with an error (' + gr.status + ').' }, 502);
      const gj = await gr.json();
      const cand = gj && Array.isArray(gj.candidates) ? gj.candidates[0] : null;
      const txt = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts.map((x: any) => String(x.text || '')).join('') : '';
      let obj: any = null;
      try { obj = JSON.parse(txt.replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim()); } catch (_e) { obj = null; }
      const items = obj && Array.isArray(obj.items) ? obj.items : [];
      const estimates = items
        .map((x: any) => ({ i: parseInt(String(x && x.i), 10), grams: typeof (x && x.grams) === 'number' ? x.grams : 0 }))
        .filter((x: any) => x.i >= 0 && x.i < est.length && x.grams > 0 && x.grams <= 5000)
        .map((x: any) => ({ i: x.i, grams: Math.round(x.grams * 10) / 10 }));
      return reply({ estimates });
    } catch (e) {
      if (e && (e as any).name === 'AbortError') return reply({ error: 'The estimate took too long. Try again.' }, 504);
      return reply({ error: 'Could not get estimates. Try again.' }, 502);
    } finally { clearTimeout(to); }
  }
  if (link) {
    try {
      const pg = await fetchPage(link);
      const rec = extractRecipe(pg.html);
      if (!rec) return reply({ error: 'No recipe data found on that page. Copy the page text and use Paste text instead.' }, 422);
      return reply({ recipe: rec, source: pg.final });
    } catch (e) {
      const m = String(e && (e as any).message);
      if (m === 'BADURL') return reply({ error: 'That does not look like a web address I can open. Use a full link that starts with https://' }, 400);
      if (m === 'NOTHTML') return reply({ error: 'That link is not a web page.' }, 422);
      if (m.indexOf('HTTP') === 0) return reply({ error: 'The site answered with an error (' + m.slice(4) + '). Some sites block automatic reading. Copy the page text and use Paste text instead.' }, 502);
      return reply({ error: 'Could not open that page. Copy the page text and use Paste text instead.' }, 502);
    }
  }
  if (photoQ || saveId) {
    const pk = Deno.env.get('PIXABAY_API_KEY');
    if (!pk) return reply({ error: 'Photo search is not set up yet (Pixabay key missing on the server).' }, 500);
    try {
      if (photoQ) {
        const ck = photoQ.toLowerCase();
        const hit = photoCache.get(ck);
        if (hit && hit.exp > Date.now()) return reply({ photos: hit.photos });
        const run = async (extra: string) => {
          const pr = await fetch('https://pixabay.com/api/?key=' + encodeURIComponent(pk) + '&image_type=photo&orientation=horizontal&safesearch=true&per_page=9' + extra + '&q=' + encodeURIComponent(photoQ));
          if (pr.status === 429) throw new Error('RATE');
          if (!pr.ok) throw new Error('HTTP' + pr.status);
          const pj = await pr.json();
          return Array.isArray(pj.hits) ? pj.hits : [];
        };
        let hits = await run('&category=food');
        if (!hits.length) hits = await run('');
        const photos = hits.map((p: any) => ({
          id: p.id,
          thumb: p.webformatURL,
          by: String(p.user || '').slice(0, 80),
          page: p.pageURL,
        })).filter((p: any) => p.id && p.thumb && /^https:\/\/pixabay\.com\//.test(String(p.page || '')));
        photoCache.set(ck, { exp: Date.now() + 24 * 3600 * 1000, photos });
        if (photoCache.size > 200) photoCache.clear();
        return reply({ photos });
      }
      // Save a copy of one photo into the caller's own folder in private storage.
      if (!uid || !/^[A-Za-z0-9_-]{1,64}$/.test(saveRid)) return reply({ error: 'Bad request' }, 400);
      const dr = await fetch('https://pixabay.com/api/?key=' + encodeURIComponent(pk) + '&id=' + saveId);
      if (dr.status === 429) return reply({ error: 'Pixabay limit reached. Try again in a minute.' }, 429);
      if (!dr.ok) return reply({ error: 'Photo lookup failed (' + dr.status + ').' }, 502);
      const dj = await dr.json();
      const h = Array.isArray(dj.hits) ? dj.hits[0] : null;
      const src = h && String(h.largeImageURL || h.webformatURL || '');
      if (!src || !/^https:\/\/[a-z0-9.-]*pixabay\.com\//i.test(src)) return reply({ error: 'Photo not found.' }, 404);
      const ir = await fetch(src);
      if (!ir.ok) return reply({ error: 'Could not download that photo (' + ir.status + ').' }, 502);
      const ct = (ir.headers.get('content-type') || '').split(';')[0].toLowerCase();
      if (['image/jpeg', 'image/png', 'image/webp'].indexOf(ct) < 0) return reply({ error: 'That photo type is not supported.' }, 422);
      const bytes = new Uint8Array(await ir.arrayBuffer());
      if (bytes.length > 5 * 1024 * 1024) return reply({ error: 'That photo is too large. Pick another.' }, 422);
      const ext = ct === 'image/png' ? 'png' : (ct === 'image/webp' ? 'webp' : 'jpg');
      const path = uid + '/' + saveRid + '-' + Date.now() + '.' + ext;
      const up = await fetch(base + '/storage/v1/object/recipe-photos/' + path, { method: 'POST', headers: { Authorization: auth, apikey, 'Content-Type': ct }, body: bytes });
      if (!up.ok) return reply({ error: 'Could not save the photo (' + up.status + '). The photo storage may not be set up yet.' }, 502);
      return reply({ path, by: String(h.user || '').slice(0, 80), page: h.pageURL });
    } catch (e) {
      if (String(e && (e as any).message) === 'RATE') return reply({ error: 'Pixabay limit reached. Try again in a minute.' }, 429);
      return reply({ error: 'Photo search failed. Try again.' }, 502);
    }
  }
  if (!q && !fdcId && !names.length && !fdcIds.length) return reply({ error: 'Send {"q": "food"}, {"fdcId": 123}, {"fdcIds": [123, 456]}, {"names": ["food", ...]} or {"url": "https://..."}' }, 400);

  const key = Deno.env.get('USDA_API_KEY');
  if (!key) return reply({ error: 'USDA key is not set on the server' }, 500);

  try {
    if (names.length) {
      const results = await inBatches(names, 4, (n) => matchOne(key, n));
      return reply({ results });
    }
    if (fdcIds.length) {
      return reply({ foods: await usdaMany(key, fdcIds) });
    }
    if (fdcId) {
      const f = await usdaDetails(key, fdcId);
      return reply({ fdcId, name: f.description, portions: portionsOf(f), sample: (Array.isArray(f.foodPortions) ? f.foodPortions : []).slice(0, 2) });
    }
    if (branded) return reply({ q, foods: await usdaSearch(key, q, 'Branded', 10) });
    return reply({ q, foods: await usdaSearch(key, q, 'Foundation,SR Legacy', 6) });
  } catch (e) {
    const m = String(e && (e as any).message);
    if (m === 'RATE') return reply({ error: 'USDA rate limit reached. Try again later.' }, 429);
    return reply({ error: 'USDA lookup failed (' + m + ')' }, 502);
  }
});
