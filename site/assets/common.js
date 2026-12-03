/* Shared bits for every page: header, footer, icons and the Label Detectives articles.
   To change a menu link or the YouTube/LinkedIn addresses, edit SITE below. */
var SITE = {
  youtube: 'https://www.youtube.com/@adam_lab',
  linkedin: 'https://www.linkedin.com/',
  menu: [
    ['index.html', 'Home'],
    ['index.html#how', 'What we check'],
    ['index.html#brands', 'Brands'],
    ['index.html#make', 'Make a tag'],
    ['detectives.html', 'Label Detectives'],
    ['games.html', 'Games'],
    ['team.html', 'Who we are']
  ]
};

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

var LOGO = '<svg width="50" height="34" viewBox="0 0 120 80" aria-hidden="true"><path d="M32 6 H108 a8 8 0 0 1 8 8 V66 a8 8 0 0 1 -8 8 H32 L6 40 Z" fill="#4cb85c"/><circle cx="25" cy="40" r="6" fill="#fff"/><path d="M54 56 C54 36 68 24 94 24 C94 46 80 58 58 58 Z" fill="#fff"/><path d="M58 56 L84 32" stroke="#4cb85c" stroke-width="3" stroke-linecap="round"/></svg>';

var ICONS = {
  Carbon: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z',
  Water: 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z',
  Chemicals: 'M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18l-5-10V2 M8 2h8 M7 15h10',
  Labour: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  Durability: 'M12 6v6l4 2 M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
  Recyclable: 'M3 12a9 9 0 0 1 15-6.7L21 8 M21 3v5h-5 M21 12a9 9 0 0 1-15 6.7L3 16 M3 21v-5h5',
  Planet: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20',
  People: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  Tips: 'M12 2l3 6.3 7 1-5 4.8 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.8 7-1L12 2Z',
  News: 'M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z M7 7h.01'
};
function icon(name, size, sw) {
  return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="#12324a" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (ICONS[name] || ICONS.News) + '"/></svg>';
}

function drawHeader() {
  var el = document.getElementById('top');
  if (!el) return;
  var page = (location.pathname.split('/').pop() || 'index.html');
  var links = SITE.menu.map(function (m) {
    var on = m[0] === page || (page === '' && m[0] === 'index.html');
    return '<a href="' + m[0] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + esc(m[1]) + '</a>';
  }).join('');
  el.innerHTML = '<div class="wrap"><a class="brand" href="index.html">' + LOGO + '<span style="color:#12324a">Eco<span>Tag</span></span></a><nav class="nav" aria-label="Main">' + links + '</nav></div>';
}

function drawFooter() {
  var el = document.getElementById('foot');
  if (!el) return;
  var yt = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#12324a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="#12324a"/></svg>';
  var li = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#12324a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v6 M8 7.5v.01 M12 17v-6 M12 13.5a2.5 2.5 0 0 1 5 0V17"/></svg>';
  el.className = 'foot-main';
  el.innerHTML = '<div class="wrap"><span class="brand" style="font-size:22px"><span>Eco<span style="color:#fff">Tag</span></span></span>' +
    '<div class="social"><a href="' + esc(SITE.youtube) + '">' + yt + 'YouTube</a><a href="' + esc(SITE.linkedin) + '">' + li + 'LinkedIn</a>' +
    '<a class="plain" href="detectives.html">Label Detectives</a><a class="plain" href="games.html">Games</a><a class="plain" href="team.html">Who we are</a></div>' +
    '<span>A school project · All brands are made up</span></div>';
}

/* Articles: the website first asks the admin store for articles.
   If none have been saved yet, it shows these starter articles. */
var STARTER_ARTICLES = [
  { id: 'fast-fashion', title: 'What is fast fashion?', tag: 'Planet', mins: 2, show: true,
    teaser: 'Cheap clothes, new styles every week. What is the real cost?',
    body: 'Fast fashion means clothes that are designed, made and sold very quickly and very cheaply. Some shops bring out new styles every single week.\n\nBecause the clothes are cheap, people buy more of them and wear each one fewer times. Lots of them are thrown away after only a few wears.\n\nMaking all these clothes uses a huge amount of energy, water and chemicals. The Ellen MacArthur Foundation, a charity that studies waste, says that around the world the equivalent of one rubbish truck full of clothes is burned or sent to landfill every second.\n\nThe good news is that we can all slow it down. Buying fewer, better clothes and wearing them for longer makes a real difference.',
    tip: 'Count how many times you have worn your favourite T-shirt. Can you reach 30 wears?' },
  { id: 'thirsty-tshirt', title: 'The thirsty T-shirt', tag: 'Planet', mins: 2, show: true,
    teaser: 'Why one cotton T-shirt can drink so much water.',
    body: 'Cotton is a plant, and it needs a lot of water to grow, especially in hot, dry places.\n\nExperts estimate that one ordinary cotton T-shirt can take around 2,700 litres of water to make. That is roughly what one person drinks in two and a half years.\n\nDyeing and washing fabric in factories uses water too, and in some places dirty water flows straight into rivers.\n\nOrganic cotton, recycled cotton, linen and hemp usually need much less water. Look out for them on the label.',
    tip: 'Check the label on three of your clothes. Which ones are cotton? Are any organic or recycled?' },
  { id: 'tiny-plastics', title: 'Tiny plastics in the wash', tag: 'Planet', mins: 2, show: true,
    teaser: 'Your fleece might be shedding plastic every time you wash it.',
    body: 'Polyester, nylon and acrylic are all kinds of plastic. When we wash clothes made from them, tiny threads called microfibres break off.\n\nMicrofibres are so small that many slip through water treatment and end up in rivers and the sea, where fish and other animals can swallow them.\n\nScientists have found microplastics almost everywhere they have looked, from beaches to Arctic ice.\n\nYou can help by washing clothes only when they need it, using a cooler and shorter wash, filling up the machine, and choosing natural or recycled fabrics.',
    tip: 'Ask a grown-up if your next wash can be cooler and fuller.' },
  { id: 'who-made', title: 'Who made my clothes?', tag: 'People', mins: 3, show: true,
    teaser: 'Every piece of clothing was made by real people. Here is their story.',
    body: 'Every piece of clothing was made by real people: farmers who grew the cotton, workers who spun and dyed it, and machinists who sewed it together.\n\nMany garment workers, most of them women, are paid very little and work long hours. Some factories are not safe.\n\nIn 2013 the Rana Plaza factory building in Bangladesh collapsed, and more than 1,100 garment workers died. It shocked the world.\n\nSince then, people everywhere have asked brands one simple question: who made my clothes? Every year, Fashion Revolution Week asks shoppers to keep asking.',
    tip: 'Look for the Fairtrade mark, or check if a brand tells you where its factories are.' },
  { id: 'kids-help', title: '5 ways kids can help', tag: 'Tips', mins: 1, show: true,
    teaser: 'Easy things you can start doing today.',
    body: '1. Love it longer. The longer you wear something, the smaller its impact.\n\n2. Swap with friends. Grown out of a jacket? Swap it for something you will wear.\n\n3. Fix it. A button or a small hole is easy to fix with a grown-up’s help.\n\n4. Buy second-hand. Charity shops are full of treasure.\n\n5. Be a label detective. Read the care label and look up the brand on Eco Tag.',
    tip: 'Pick one of the five and try it this week.' },
  { id: 'why-label', title: 'Why clothes need a label', tag: 'News', mins: 2, show: true,
    teaser: 'Food has labels. Why don’t our clothes?',
    body: 'Food has labels showing fat, sugar and salt, so we can make healthier choices. Clothes have nothing like that for the planet.\n\nSome countries are starting to change this. France has a scheme where clothes sold there can show an environmental score. It started on a voluntary basis in October 2025.\n\nEco Tag is our idea for a simple label anyone can understand: six categories and one grade from A to E.\n\nWe are asking brands to use it voluntarily now, until the law makes a label like this a must.',
    tip: 'Make your own Eco Tag on our home page and see what grade you get.' }
];
var TAG_TINT = { Planet: '#d6efff', People: '#ffe9d6', Tips: '#d9f5cf', News: '#fff3c4' };

/* Cover pictures. Each starter article has its own picture in assets/covers.
   A new article can pick a picture in the admin page, or paste a web address (https://...) of an image.
   If it has none, it gets the picture for its topic. */
var COVER_LIST = [
  ['fast-fashion', 'Clothes rail'], ['thirsty-tshirt', 'Thirsty T-shirt'], ['tiny-plastics', 'Washing machine and sea'],
  ['who-made', 'Sewing machine'], ['kids-help', 'Fixing a T-shirt'], ['why-label', 'Eco Tag and food label'],
  ['topic-planet', 'Planet'], ['topic-people', 'People'], ['topic-tips', 'Light bulb'], ['topic-news', 'Newspaper']
];
function coverOf(a) {
  var c = String(a.cover || '');
  if (/^https:\/\/[^\s"'<>]+$/i.test(c)) return c;
  var ids = COVER_LIST.map(function (x) { return x[0]; });
  if (ids.indexOf(c) !== -1) return '/assets/covers/' + c + '.svg';
  if (ids.indexOf(a.id) !== -1) return '/assets/covers/' + a.id + '.svg';
  return '/assets/covers/topic-' + String(a.tag || 'news').toLowerCase().replace(/[^a-z]/g, '') + '.svg';
}

function loadArticles(includeHidden) {
  return fetch('/api/articles', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('no api'); return r.json(); })
    .then(function (list) { return Array.isArray(list) && list.length ? list : STARTER_ARTICLES; })
    .catch(function () { return STARTER_ARTICLES; })
    .then(function (list) { return includeHidden ? list : list.filter(function (a) { return a.show !== false; }); });
}

function postCard(a, delay) {
  return '<a class="post lift up" style="animation-delay:' + (delay || 0) + 's" href="detectives.html#' + encodeURIComponent(a.id) + '">' +
    '<span class="pic" style="background:' + (TAG_TINT[a.tag] || '#d6efff') + '"><img src="' + esc(coverOf(a)) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'"></span>' +
    '<span class="txt"><span class="eyebrow">' + esc(a.tag) + ' · ' + esc(a.mins || 2) + ' min read</span><b>' + esc(a.title) + '</b>' +
    '<span class="muted" style="font-size:16px">' + esc(a.teaser) + '</span><span style="font-weight:900;color:#2f7d3a;font-size:15px">Read →</span></span></a>';
}


/* "Did you know?" pop-up. It stays on screen until someone presses the close button.
   To add a fact, add a new line to DID_YOU_KNOW. */
var DID_YOU_KNOW = [
  'One ordinary cotton T-shirt can take around 2,700 litres of water to make.',
  'Around the world, about one rubbish truck of clothes is burned or dumped every second.',
  'Washing polyester clothes can release tiny plastic threads that end up in rivers and seas.',
  'Clothes shipped by sea make far less pollution than clothes sent by plane.',
  'Some fleeces are made from recycled plastic bottles.',
  'Wearing your clothes for longer is one of the easiest ways to help the planet.',
  'Clothes made from mixed fabrics are much harder to recycle.',
  'France started a voluntary environmental score for clothes in October 2025.'
];
var BULB = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#12324a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/></svg>';
function drawDidYouKnow() {
  if (location.pathname.indexOf('/admin') !== -1 || location.pathname.indexOf('games') !== -1 || !DID_YOU_KNOW.length) return;
  var i = Math.floor(Math.random() * DID_YOU_KNOW.length), closed = false;
  try { closed = sessionStorage.getItem('ecotag-dyk') === 'closed'; } catch (e) {}
  var box = document.createElement('div');
  document.body.appendChild(box);
  function show() {
    if (closed) {
      box.innerHTML = '<button type="button" class="dyk-open" id="dykOpen">' + '<span class="dyk-bulb" style="width:32px;height:32px">' + BULB + '</span>Did you know?</button>';
      document.getElementById('dykOpen').onclick = function () { closed = false; save(); show(); };
      return;
    }
    box.innerHTML = '<aside class="dyk" role="complementary" aria-label="Did you know?">' +
      '<div class="dyk-head"><span class="dyk-title"><span class="dyk-bulb">' + BULB + '</span>Did you know?</span>' +
      '<button type="button" class="dyk-x" id="dykClose" aria-label="Close">×</button></div>' +
      '<p class="dyk-fact" aria-live="polite" id="dykFact">' + esc(DID_YOU_KNOW[i]) + '</p>' +
      '<div class="dyk-foot"><span class="dyk-count" id="dykCount">Fact ' + (i + 1) + ' of ' + DID_YOU_KNOW.length + '</span>' +
      '<button type="button" class="btn" id="dykNext" style="padding:8px 18px;font-size:15px">Next fact →</button></div></aside>';
    document.getElementById('dykClose').onclick = function () { closed = true; save(); show(); };
    document.getElementById('dykNext').onclick = function () {
      i = (i + 1) % DID_YOU_KNOW.length;
      var f = document.getElementById('dykFact'); f.textContent = DID_YOU_KNOW[i];
      f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');
      document.getElementById('dykCount').textContent = 'Fact ' + (i + 1) + ' of ' + DID_YOU_KNOW.length;
    };
  }
  function save() { try { sessionStorage.setItem('ecotag-dyk', closed ? 'closed' : 'open'); } catch (e) {} }
  show();
}

document.addEventListener('DOMContentLoaded', function () { drawHeader(); drawFooter(); setTimeout(drawDidYouKnow, 1200); });
