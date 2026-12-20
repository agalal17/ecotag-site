/* Home page: brands, label, categories, tag builder, game and pledge.
   To add or change a brand, edit BRANDS below.
   Each brand has 6 letters, one per category in this order:
   Carbon, Water, Chemicals, Labour, Durability, Recyclable
   g = Good, m = Medium, h = High impact */
var BRANDS = [
  ['Leafline', 'Kids clothes', 'ggmggg', 'Organic cotton, made close to home.'],
  ['Sunny Stitch', 'Family basics', 'mmgmgm', 'Natural fabrics that last a long time.'],
  ['Polar Pine', 'Outdoor wear', 'gggggm', 'Recycled fleece and a repair service.'],
  ['Cotton Cloud', 'Babywear', 'mmggmm', 'Certified safe dyes on soft cotton.'],
  ['Sprint Co.', 'Sportswear', 'mmmmgm', 'Tough kit, but lots of polyester.'],
  ['Riverstone', 'High-street fashion', 'mmmmmh', 'Average on most things, no reuse scheme.'],
  ['Fizzy Threads', 'Fast fashion', 'hhmmhm', 'New styles every week, shipped far.'],
  ['QuickTrend', 'Fast fashion', 'hhhmhm', 'Very cheap clothes that wear out quickly.']
];

/* How much each category counts (must add up to 1). Same as the Excel matrix. */
var WEIGHTS = [0.2, 0.2, 0.15, 0.15, 0.15, 0.15];

var CATS = [
  { name: 'Carbon', short: 'Pollution that warms the planet',
    what: 'The greenhouse gases made when the fabric is grown, the clothes are sewn and shipped to the shops.',
    why: 'These gases trap heat around the Earth and make our planet warmer.',
    check: 'Where it was made, how far it travelled and what fabric it is.',
    fact: 'Clothes shipped by sea make far less pollution than clothes sent by plane.',
    g: 'Made nearby with low-carbon fabric', m: 'Average pollution', h: 'Plastic fabric shipped across the world' },
  { name: 'Water', short: 'Water used to grow and dye fabric',
    what: 'How much water it takes to grow the plants, and to wash and dye the fabric.',
    why: 'Thirsty cotton fields and dye factories can dry up rivers that people and animals need.',
    check: 'The type of fabric, and whether it is organic or recycled.',
    fact: 'One ordinary cotton T-shirt can take around 2,700 litres of water to make.',
    g: 'Recycled fabric, linen or hemp', m: 'Organic cotton', h: 'Ordinary cotton' },
  { name: 'Chemicals', short: 'Dyes and treatments',
    what: 'The dyes, bleaches and finishes used to colour fabric and make it soft or waterproof.',
    why: 'Harmful chemicals can pollute rivers and irritate your skin.',
    check: 'We look for safety certificates such as OEKO-TEX or GOTS.',
    fact: 'Some rivers near dye factories turn the colour of the season’s fashion.',
    g: 'Has a safety certificate', m: 'Some information', h: 'No information' },
  { name: 'Labour', short: 'How workers are treated',
    what: 'Whether the people who make our clothes are paid enough to live on and work somewhere safe.',
    why: 'Many garment workers are paid too little and work very long hours.',
    check: 'Fairtrade marks and what the brand says about pay and factories.',
    fact: 'A single T-shirt can pass through the hands of many workers in different countries.',
    g: 'Fairtrade or a fair-pay promise', m: 'Some information', h: 'No information' },
  { name: 'Durability', short: 'How long it stays good',
    what: 'Whether it keeps its shape and colour, wash after wash.',
    why: 'Clothes that last mean fewer new clothes need to be made.',
    check: 'A wash test: does it shrink, fade or tear after 10 washes?',
    fact: 'Wearing clothes for longer is one of the easiest ways to help the planet.',
    g: 'Still good after 10+ washes', m: 'Some fading or shrinking', h: 'Damaged quickly' },
  { name: 'Recyclable', short: 'What happens at the end',
    what: 'Whether it can be repaired, passed on, taken back by the shop or recycled.',
    why: 'Most old clothes end up in landfill or are burned.',
    check: 'Repair services, take-back schemes and single-fabric designs.',
    fact: 'Clothes made from mixed fabrics are much harder to recycle.',
    g: 'Repair or take-back scheme', m: 'Fabric can be recycled', h: 'Mixed fabrics, no scheme' }
];
var LV = { g: { label: 'GOOD', bg: '#8edb7a', v: 3, next: 'h' }, m: { label: 'MEDIUM', bg: '#ffe27a', v: 2, next: 'g' }, h: { label: 'HIGH IMPACT', bg: '#ff9b9b', v: 1, next: 'm' } };
var GC = { A: ['#4cd06a', 'Best for the planet'], B: ['#a8e67d', 'Better choice'], C: ['#ffd95c', 'OK choice'], D: ['#ffb066', 'Poor choice'], E: ['#ff7d7d', 'Worst for the planet'] };

function pctOf(lv) { var p = 0; lv.forEach(function (l, i) { p += WEIGHTS[i] * LV[l].v / 3; }); return p; }
function gradeOf(p) { return p >= 0.9 ? 'A' : p >= 0.75 ? 'B' : p >= 0.6 ? 'C' : p >= 0.45 ? 'D' : 'E'; }
function $(id) { return document.getElementById(id); }

var all = BRANDS.map(function (b) { var lv = b[2].split(''); var p = pctOf(lv); return { name: b[0], type: b[1], lv: lv, pct: p, grade: gradeOf(p), hint: b[3] }; });
var state = { q: '', gf: 'All', sort: 'best', sel: null, row: -1, cat: 0, my: 'mmmmmm'.split(''), gi: 0, guess: null, score: 0, played: 0 };

function gradeBoxes(active) {
  return '<div class="grades">' + ['A', 'B', 'C', 'D', 'E'].map(function (g) {
    return '<div class="' + (g === active ? 'on' : '') + '" style="background:' + GC[g][0] + '">' + g + '</div>'; }).join('') + '</div>';
}

/* Brands */
function drawFilters() {
  $('filters').innerHTML = ['All', 'A', 'B', 'C', 'D', 'E'].map(function (g) {
    var on = state.gf === g;
    return '<button type="button" class="chip" data-gf="' + g + '" aria-pressed="' + on + '" style="' + (on && g !== 'All' ? 'background:' + GC[g][0] : '') + '">' + (g === 'All' ? 'All grades' : 'Grade ' + g) + '</button>';
  }).join('');
}
function drawBrands() {
  var q = state.q.trim().toLowerCase();
  var shown = all.filter(function (c) { return (!q || c.name.toLowerCase().indexOf(q) !== -1 || c.type.toLowerCase().indexOf(q) !== -1) && (state.gf === 'All' || c.grade === state.gf); });
  shown.sort(function (a, b) { return state.sort === 'best' ? b.pct - a.pct : a.name.localeCompare(b.name); });
  $('count').textContent = shown.length === 1 ? '1 brand' : shown.length + ' brands';
  $('noBrands').hidden = shown.length > 0;
  $('brandGrid').innerHTML = shown.map(function (c, i) {
    return '<button type="button" class="bcard lift up" style="animation-delay:' + (i * 0.05) + 's" data-brand="' + esc(c.name) + '" aria-pressed="' + (state.sel === c.name) + '">' +
      '<span><b>' + esc(c.name) + '</b><small>' + esc(c.type) + '</small></span><span class="grade" style="background:' + GC[c.grade][0] + '">' + c.grade + '</span></button>';
  }).join('');
}
function drawDetail(animate) {
  var c = all.filter(function (b) { return b.name === state.sel; })[0];
  if (!c) { $('detail').innerHTML = '<div class="card" style="background:var(--sky2);border:2px dashed #bfe3f7;border-radius:30px;text-align:center;font-weight:800;color:var(--muted)">Tap a brand to see its Eco Tag</div>'; return; }
  var rows = c.lv.map(function (l, i) {
    var open = state.row === i;
    return '<div class="lrow"><button type="button" data-row="' + i + '" aria-expanded="' + open + '"><span class="nm"><span class="muted" style="display:inline-block;width:14px;font-size:13px">' + (open ? '▾' : '▸') + '</span>' + CATS[i].name + '</span>' +
      '<span class="pillv" style="background:' + LV[l].bg + '">' + LV[l].label + '</span></button>' +
      (open ? '<div class="more pop"><span><b>' + esc(c.name) + ':</b> ' + esc(CATS[i][l]) + '</span><span class="muted"><b style="color:#12324a">What it means:</b> ' + esc(CATS[i].what) + '</span><span class="muted"><b style="color:#12324a">Why it matters:</b> ' + esc(CATS[i].why) + '</span></div>' : '') + '</div>';
  }).join('');
  var good = c.lv.map(function (l, i) { return l === 'g' ? '<span class="tag-good">✓ ' + CATS[i].name + '</span>' : ''; }).join('');
  var bad = c.lv.map(function (l, i) { return l === 'h' ? '<span class="tag-bad">! ' + CATS[i].name + '</span>' : ''; }).join('');
  var pct = Math.round(c.pct * 100) + '%';
  $('detail').innerHTML = '<div class="row' + (animate ? ' pop' : '') + '" style="background:var(--sky2);border-radius:30px;padding:28px;gap:28px">' +
    '<div class="label" style="flex:1 1 320px"><div class="head"><div><div class="title">Eco<span>Tag</span></div><div class="muted" style="font-size:13px">' + esc(c.name) + '</div></div>' + LOGO + '</div>' +
    gradeBoxes(c.grade) + rows + '<div class="foot">Made-up brand · example scores</div></div>' +
    '<div class="grow stack" style="gap:14px"><span class="eyebrow">' + esc(c.type) + '</span><h3 style="font-size:40px;letter-spacing:-1px">' + esc(c.name) + '</h3>' +
    '<div style="display:flex;align-items:center;gap:16px"><span class="grade pulse" style="width:76px;height:76px;font-size:40px;background:' + GC[c.grade][0] + '">' + c.grade + '</span>' +
    '<span><span style="display:block;font-weight:900;font-size:24px">' + GC[c.grade][1] + '</span><span class="muted" style="font-weight:700;font-size:15px">Score ' + pct + '</span></span></div>' +
    '<div class="bar"><i style="width:' + pct + ';background:' + GC[c.grade][0] + '"></i></div>' +
    '<div class="tags">' + good + bad + '</div><span class="muted" style="font-size:15px">Tap any line on the label to learn more.</span></div></div>';
}

/* Categories */
function drawCats() {
  if (!$('catBtns').firstChild) {
    $('catBtns').innerHTML = CATS.map(function (c, i) {
      return '<button type="button" class="cattile" data-cat="' + i + '" style="--d:' + (i * 0.08) + 's;--b:' + (i * 0.35) + 's">' +
        '<span class="big">' + icon(c.name, 30) + '</span><span class="nm">' + c.name + '</span><span class="sh">' + c.short + '</span></button>';
    }).join('');
  }
  $('catBtns').querySelectorAll('.cattile').forEach(function (b, i) { b.setAttribute('aria-pressed', state.cat === i); });
  var c = CATS[state.cat];
  $('catPanel').innerHTML = '<div class="row catin" style="gap:28px"><div class="grow stack" style="gap:16px">' +
    '<div style="display:flex;align-items:center;gap:14px"><span class="ico spinin" style="width:60px;height:60px;border-radius:18px;background:#d9f5cf">' + icon(c.name, 32) + '</span><span><span style="display:block;font-size:32px;font-weight:900;line-height:1.1">' + c.name + '</span><span class="muted" style="font-weight:700;font-size:16px">' + c.short + '</span></span></div>' +
    '<div class="grid-wide stagger" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">' +
    '<div class="fact"><b>What it means</b><br><span class="muted" style="font-size:16px">' + c.what + '</span></div>' +
    '<div class="fact"><b>Why it matters</b><br><span class="muted" style="font-size:16px">' + c.why + '</span></div>' +
    '<div class="fact"><b>How we check</b><br><span class="muted" style="font-size:16px">' + c.check + '</span></div>' +
    '<div class="fact yellow"><b>Did you know?</b><br><span class="muted" style="font-size:16px">' + c.fact + '</span></div></div></div>' +
    '<div class="side stack rates" style="gap:10px"><b style="font-size:17px">How each line is rated</b><span class="muted" style="font-size:14px;font-weight:700">Every line gets one of 3 ratings:</span>' +
    '<div class="rate" style="background:#d9f5cf"><b>GOOD</b><span style="font-size:15px">' + c.g + '</span></div>' +
    '<div class="rate" style="background:#fff3c4"><b>MEDIUM</b><span style="font-size:15px">' + c.m + '</span></div>' +
    '<div class="rate" style="background:#ffe0e0"><b>HIGH IMPACT</b><span style="font-size:15px">' + c.h + '</span></div></div></div>';
  $('key').innerHTML = ['A', 'B', 'C', 'D', 'E'].map(function (g) {
    return '<span style="display:flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:6px 16px 6px 6px;font-weight:800;font-size:15px"><span class="grade" style="width:34px;height:34px;font-size:16px;background:' + GC[g][0] + '">' + g + '</span>' + GC[g][1] + '</span>';
  }).join('');
}

/* Eco Tag label, drawn like the printed sample label */
function ecoLabel(brand, item, lv, small) {
  var p = pctOf(lv), g = gradeOf(p);
  return '<div class="elabel">' +
    '<div class="lh"><span class="lg">Eco<span>Tag</span></span><svg width="44" height="30" viewBox="0 0 120 80" aria-hidden="true"><path d="M32 6 H108 a8 8 0 0 1 8 8 V66 a8 8 0 0 1 -8 8 H32 L6 40 Z" fill="#4cb85c"/><circle cx="25" cy="40" r="6" fill="#fff"/><path d="M54 56 C54 36 68 24 94 24 C94 46 80 58 58 58 Z" fill="#fff"/></svg></div>' +
    '<div class="who">' + esc(brand) + ' · ' + esc(item) + '</div><div class="ex">Example label</div><hr>' +
    '<div class="og">OVERALL PLANET GRADE</div>' +
    '<div class="gs">' + ['A', 'B', 'C', 'D', 'E'].map(function (x) { return '<span class="' + (x === g ? 'on' : '') + '" style="background:' + GC[x][0] + '">' + x + '</span>'; }).join('') + '</div>' +
    '<div class="sc">Score ' + Math.round(p * 100) + '%</div>' +
    lv.map(function (l, i) {
      var v = LV[l].v;
      return '<div class="r6"><span><b>' + CATS[i].name + '</b><small>' + CATS[i].short + '</small></span><span class="rt"><span class="dots">' +
        [1, 2, 3].map(function (k) { return '<i class="' + (k <= v ? 'f' : '') + '"></i>'; }).join('') + '</span><span class="pl" style="background:' + LV[l].bg + '">' + LV[l].label + '</span></span></div>';
    }).join('') +
    '<div class="ft"><span><i class="f"></i><i class="f"></i><i class="f"></i> Good</span><span><i class="f"></i><i class="f"></i><i></i> Medium</span><span><i class="f"></i><i></i><i></i> High impact</span></div>' +
    '<div class="url">www.ecotag.org.uk</div></div>';
}

/* Builder */
function drawBuilder(bounce) {
  $('builder').innerHTML = state.my.map(function (l, i) {
    return '<button type="button" class="build lift" data-build="' + i + '"><span style="font-weight:900;font-size:17px">' + CATS[i].name + '</span><span class="pillv" style="width:110px;font-size:13px;padding:5px 0;background:' + LV[l].bg + '">' + LV[l].label + '</span></button>';
  }).join('');
  var p = pctOf(state.my), g = gradeOf(p);
  var el = $('myGrade'); el.textContent = g; el.style.background = GC[g][0];
  if (bounce) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  $('myMeaning').textContent = GC[g][1];
  $('myBar').style.width = Math.round(p * 100) + '%'; $('myBar').style.background = GC[g][0];
  $('myPct').textContent = 'Score ' + Math.round(p * 100) + '%';
  $('myLabel').innerHTML = ecoLabel($('myBrand').value.trim() || 'My Brand', $('myItem').value.trim() || 'T-shirt', state.my);
  if (bounce) { var on = $('myLabel').querySelector('.gs .on'); if (on) on.classList.add('pop'); var h = $('myLabel'); h.classList.remove('jiggle'); void h.offsetWidth; h.classList.add('jiggle'); }
}
['myBrand', 'myItem'].forEach(function (k) { $(k).addEventListener('input', function () { drawBuilder(false); }); });
$('introLabel').innerHTML = ecoLabel('Leafline', 'Organic cotton T-shirt', 'ggmggg'.split(''));

/* Game */
function drawGame() {
  var b = all[state.gi % all.length], answered = state.guess !== null;
  $('gName').textContent = b.name;
  $('gHint').textContent = b.type + ' · ' + b.hint;
  $('gOpts').innerHTML = ['A', 'B', 'C', 'D', 'E'].map(function (g) {
    var bg = !answered || g === b.grade ? GC[g][0] : '#f2f6f9';
    return '<button type="button" class="gopt lift' + (answered && g === state.guess ? ' pick' : '') + '" data-guess="' + g + '" style="background:' + bg + '"' + (answered ? ' disabled' : '') + '>' + g + '</button>';
  }).join('');
  $('gResult').innerHTML = answered ? '<div class="pop" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;border-radius:18px;padding:14px 18px;background:' + (state.guess === b.grade ? '#d9f5cf' : '#fff3c4') + '"><span style="font-weight:900;font-size:18px">' + (state.guess === b.grade ? 'Correct! ' : 'Not quite. ') + 'It is grade ' + b.grade + '.</span><button type="button" class="btn dark" id="nextGame">Next brand →</button></div>' : '';
  $('gScore').textContent = 'Score: ' + state.score + ' / ' + state.played;
}

/* Pledge (remembered on this device only) */
function drawPledge() {
  var on = false; try { on = localStorage.getItem('ecotag-pledge') === 'yes'; } catch (e) {}
  $('pledgeBtn').textContent = on ? '✓ You pledged!' : 'I pledge';
  $('pledgeBtn').style.background = on ? '#8edb7a' : '#ffd95c';
  $('pledgeMsg').textContent = on ? 'Thank you for helping the planet!' : 'Tap to make your promise.';
}

document.addEventListener('click', function (e) {
  var t = e.target.closest('button'); if (!t) return;
  if (t.dataset.gf) { state.gf = t.dataset.gf; drawFilters(); drawBrands(); }
  else if (t.dataset.brand) { state.sel = t.dataset.brand; state.row = -1; drawBrands(); drawDetail(true); }
  else if (t.dataset.row) { var r = +t.dataset.row; state.row = state.row === r ? -1 : r; drawDetail(false); }
  else if (t.dataset.cat) { state.cat = +t.dataset.cat; drawCats(); }
  else if (t.dataset.build) { var i = +t.dataset.build; state.my[i] = LV[state.my[i]].next; drawBuilder(true); }
  else if (t.dataset.guess) { if (state.guess !== null) return; state.guess = t.dataset.guess; state.played++; if (state.guess === all[state.gi % all.length].grade) state.score++; drawGame(); }
  else if (t.id === 'nextGame') { state.gi++; state.guess = null; drawGame(); }
  else if (t.id === 'sortBtn') { state.sort = state.sort === 'best' ? 'az' : 'best'; t.textContent = 'Sort: ' + (state.sort === 'best' ? 'Best first' : 'A to Z'); drawBrands(); }
  else if (t.id === 'resetBuild') { state.my = 'mmmmmm'.split(''); $('myBrand').value = ''; $('myItem').value = ''; drawBuilder(true); }
  else if (t.id === 'pledgeBtn') { try { var on = localStorage.getItem('ecotag-pledge') === 'yes'; localStorage.setItem('ecotag-pledge', on ? 'no' : 'yes'); } catch (err) {} drawPledge(); }
});
$('q').addEventListener('input', function (e) { state.q = e.target.value; drawBrands(); });
$('searchForm').addEventListener('submit', function (e) { e.preventDefault(); document.getElementById('brands').scrollIntoView({ behavior: 'smooth' }); });

drawFilters(); drawBrands(); drawDetail(false); drawCats(); drawBuilder(false); drawGame(); drawPledge();
loadArticles(false).then(function (list) { $('latest').innerHTML = list.slice(0, 3).map(function (a, i) { return postCard(a, i * 0.06); }).join(''); });
