/* RKL Car Spray guide - the interactive parts of this page (guide code only, not the script) */
(function () {
    'use strict';
    const D = window.CG, $ = (id) => document.getElementById(id);
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const icon = (id, cls) => `<svg class="${cls || 'i'}"><use href="#${id}"/></svg>`;
    const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('rklcg_' + k)); localStorage.setItem('rklcg_' + k, JSON.stringify(v)); } catch (e) { return null; } };
    const num = (id, d) => { const v = parseFloat($(id).value); return isFinite(v) ? v : d; };
    let toastT = 0;
    function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200); }
    const copy = (txt) => (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Copied'), () => toast('Select the text and copy it'));
    // tabs: buttons from a list, one card under them; paint(i) fills it
    function tabs(boxId, list, label, paint, key) {
        let cur = Math.min(list.length - 1, Math.max(0, (key && store(key)) || 0));
        $(boxId).innerHTML = list.map((x, i) => `<button class="btn sm${i === cur ? ' on' : ''}" data-t="${i}">${esc(label(x))}</button>`).join('');
        const go = () => { $(boxId).querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === cur)); paint(list[cur], cur); };
        $(boxId).onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b) return; cur = +b.dataset.t; if (key) store(key, cur); go(); };
        go();
    }

    // ------------------------------------------------------------------------------------------------- nav
    const links = [...document.querySelectorAll('#nav a.n')];
    const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
    function markNav() {
        let cur = 0;
        secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) cur = i; });
        links.forEach((a, i) => a.classList.toggle('on', i === cur));
    }
    window.addEventListener('scroll', markNav, { passive: true });
    markNav();
    $('navBtn').onclick = () => $('nav').classList.toggle('open');
    links.forEach((a) => a.addEventListener('click', () => $('nav').classList.remove('open')));
    if (D.tebex) { $('buyBtn').href = D.tebex; $('buyBtn').target = '_blank'; $('buyBtn').rel = 'noopener'; }

    // ------------------------------------------------------------------------------------------------- install
    const INV = [
        { t: 'ox_inventory / Qbox', p: 'Paste into <code>ox_inventory/data/items.lua</code>, inside the big <code>return { ... }</code>, and copy the two pictures to <code>ox_inventory/web/images</code>. Qbox uses ox_inventory: these lines. The stickers left on a roll show on the item. To sell them, add <code>{ name = \'car_sticker\', price = 60 }</code> and <code>{ name = \'sticker_scraper\', price = 25 }</code> to a shop in <code>data/shops.lua</code>.',
            c: "['car_sticker'] = {\n    label = 'Sticker Roll',\n    weight = 100,\n    stack = false,\n    consume = 0,\n    description = 'Vinyl for your own car stickers. A few stickers per roll.',\n    client = { export = 'rklcarspray.useSticker' },\n},\n['sticker_scraper'] = {\n    label = 'Sticker Scraper',\n    weight = 100,\n    stack = true,\n    consume = 0,\n    description = 'Scrape stickers off a car.',\n    client = { export = 'rklcarspray.useScraper' },\n}," },
        { t: 'QBCore', p: 'Paste into <code>qb-core/shared/items.lua</code> and copy the pictures to <code>qb-inventory/html/images</code>. The script makes both items usable by itself.',
            c: "car_sticker     = { name = 'car_sticker',     label = 'Sticker Roll',    weight = 100, type = 'item', image = 'car_sticker.png',     unique = true,  useable = true, shouldClose = true, description = 'Vinyl for your own car stickers.' },\nsticker_scraper = { name = 'sticker_scraper', label = 'Sticker Scraper', weight = 100, type = 'item', image = 'sticker_scraper.png', unique = false, useable = true, shouldClose = true, description = 'Scrape stickers off a car.' }," },
        { t: 'ESX', p: 'Run once in your database (also in <code>install/esx_items.sql</code>). The script makes both items usable by itself.',
            c: "INSERT INTO `items` (`name`, `label`, `weight`, `rare`, `can_remove`) VALUES\n    ('car_sticker', 'Sticker Roll', 1, 0, 1),\n    ('sticker_scraper', 'Sticker Scraper', 1, 0, 1)\nON DUPLICATE KEY UPDATE `label` = VALUES(`label`);" },
    ];
    let invNow = INV[0];
    tabs('invTabs', INV, (x) => x.t, (x) => { invNow = x; $('invBox').innerHTML = `<p>${x.p}</p><pre>${esc(x.c)}</pre><button class="btn sm" data-copy="1" style="margin-top:.5rem">Copy</button>`; }, 'inv');
    $('invTabs').addEventListener('click', (e) => e.stopPropagation());
    $('invBox').onclick = (e) => { e.stopPropagation(); if (e.target.closest('[data-copy]')) copy(invNow.c); };

    const done = store('install') || {};
    function paintInstall() {
        const items = [...document.querySelectorAll('#instSteps li')];
        items.forEach((li) => li.classList.toggle('done', !!done[li.dataset.k]));
        $('instBar').style.width = Math.round(items.filter((li) => done[li.dataset.k]).length * 100 / items.length) + '%';
    }
    document.querySelectorAll('#instSteps li').forEach((li) => {
        li.onclick = (e) => { if (e.target.closest('pre, button, a')) return; done[li.dataset.k] = !done[li.dataset.k]; store('install', done); paintInstall(); };
    });
    paintInstall();

    // ------------------------------------------------------------------------------------------------- commands
    let who = 'all';
    const whoTag = { everyone: '', admin: 'mus', console: 'ink' };
    $('cmdWho').innerHTML = ['all'].concat(Object.keys(D.roles)).map((k) => `<button class="btn sm${k === 'all' ? ' on' : ''}" data-w="${k}">${k === 'all' ? 'All' : esc(D.roles[k])}</button>`).join('');
    function paintCmds() {
        const q = $('cmdQ').value.trim().toLowerCase();
        const rows = D.commands.filter((c) => (who === 'all' || c.who.includes(who)) && (!q || (c.cmd + ' ' + c.what).toLowerCase().includes(q)));
        $('cmdList').innerHTML = rows.map((c) => `<tr class="cmd"><td><code>${esc(c.cmd)}</code></td><td><div class="who">${c.who.map((w) => `<span class="tag ${whoTag[w]}">${esc(D.roles[w])}</span>`).join('')}</div></td><td>${esc(c.what)}</td></tr>`).join('')
            || '<tr><td colspan="3" class="dim">Nothing found.</td></tr>';
    }
    $('cmdQ').oninput = paintCmds;
    $('cmdWho').onclick = (e) => { const b = e.target.closest('[data-w]'); if (!b) return; who = b.dataset.w; $('cmdWho').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); paintCmds(); };
    paintCmds();

    // ------------------------------------------------------------------------------------------------- studio hotspots
    const spots = $('spots');
    D.spots.forEach((s, i) => {
        const b = document.createElement('button');
        b.className = 'dot'; b.textContent = i + 1; b.style.left = s.x + '%'; b.style.top = s.y + '%'; b.title = s.t;
        b.onclick = () => {
            spots.querySelectorAll('.dot').forEach((x) => x.classList.toggle('on', x === b));
            $('spotInfo').innerHTML = `<div class="num">${i + 1}</div><div><b>${esc(s.t)}</b><div class="dim">${esc(s.d)}</div></div>`;
        };
        spots.appendChild(b);
    });

    // ------------------------------------------------------------------------------------------------- sticker or spray
    tabs('styTabs', D.styles, (s) => s.t, (s) => {
        $('styPic').innerHTML = `<img src="img/${s.pic}.webp" alt="${esc(s.t)}" loading="lazy" style="max-height:15rem;max-width:100%">`;
        $('styTxt').innerHTML = `<h3>${icon('i-brush')}${esc(s.t)}</h3><p>${esc(s.d)}</p><p style="margin-top:.6rem"><code>/carsprayadmin</code> &gt; Settings &gt; How it goes on: <b>${s.id === 'sticker' ? 'Sticker' : 'Spray paint'}</b> (<code>Style = '${s.id}'</code>). The STICK IT button says ${s.id === 'sticker' ? 'STICK IT' : 'SPRAY IT'}.</p>`;
    });

    // ------------------------------------------------------------------------------------------------- aim keys + time
    $('aimKeys').innerHTML = D.aimKeys.map(([k, t]) => `<tr><td><b>${esc(k)}</b></td><td class="dim">${esc(t)}</td></tr>`).join('');
    function paintStkT() {
        // the script: StickTime x max(0.4, long side) + StickPerM2 x width x height (shared/util.lua SU.StickTime)
        const long = Math.max(0.1, Math.min(1.5, num('stkW', 0.6))), r = num('stkR', 0.75);
        const area = long * long * r, sec = Math.max(0.5, 3 * Math.max(0.4, long) + 2 * area);
        $('stkT').innerHTML = `a <b>${long.toFixed(1)} x ${(long * r).toFixed(2)} m</b> sticker (${area.toFixed(2)} m&sup2;) takes <b>${sec.toFixed(1)} s</b>.`;
    }
    $('stkW').oninput = paintStkT; $('stkR').onchange = paintStkT;
    paintStkT();

    // ------------------------------------------------------------------------------------------------- whose car
    // the same rules as server/main.lua (mayStick / mayScrape); jobs: mechanic = StickJobs + ScrapeJobs, police = ScrapeJobs
    const WHO = [
        { k: 'owner', t: 'The car\'s owner' },
        { k: 'placer', t: 'Who put it on' },
        { k: 'mechanic', t: 'Mechanic' },
        { k: 'police', t: 'Police' },
        { k: 'anyone', t: 'Anyone else' },
        { k: 'admin', t: 'Admin' },
    ];
    const CAR = [
        { k: 'owned', t: 'A player\'s car' },
        { k: 'nobody', t: 'Nobody owns it (local, rental)' },
        { k: 'unknown', t: 'No garage (standalone)' },
    ];
    let wcWho = 0, wcCar = 0;
    const pick = (box, list, get, set) => {
        $(box).innerHTML = list.map((x, i) => `<button class="btn sm${i === get() ? ' on' : ''}" data-i="${i}">${esc(x.t)}</button>`).join('');
        $(box).onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; set(+b.dataset.i); $(box).querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); paintWhose(); };
    };
    function paintWhose() {
        let role = WHO[wcWho].k;
        const car = CAR[wcCar].k;
        const ownerOnly = $('wcOwnerOnly').checked, unowned = $('wcUnowned').checked, ownerRemove = $('wcOwnerRemove').checked, scraper = $('wcScraper').checked;
        let note = '';
        if (role === 'owner' && car !== 'owned') { role = 'anyone'; note = 'Nobody owns this car, so you count as anyone else.'; }
        const stickJob = role === 'mechanic', scrapeJob = role === 'mechanic' || role === 'police';
        // put a sticker on
        let st, sw;
        if (role === 'admin') { st = true; sw = 'Admins put stickers on any car (no roll needed).'; }
        else if (car === 'owned') {
            if (role === 'owner') { st = true; sw = 'It is your car.'; }
            else if (!ownerOnly) { st = true; sw = 'OwnerOnly is off: anyone may put stickers on owned cars.'; }
            else if (stickJob) { st = true; sw = 'Mechanic is in StickJobs: a wrap shop works on anyone\'s car.'; }
            else { st = false; sw = '"This is not your car": OwnerOnly is on, and you are not its owner, in StickJobs or an admin.'; }
        } else if (car === 'nobody') {
            if (!unowned && !stickJob) { st = false; sw = '"Only cars someone owns": Unowned is off.'; }
            else { st = true; sw = 'A car nobody owns: the sticker comes off by itself after UnownedHours (24 h).'; }
        } else { st = true; sw = 'No garage is connected (Config.Vehicles.Owners = \'none\' or no oxmysql): every car is open and stickers stay.'; }
        if (st && role !== 'admin') sw += ' Needs a Sticker Roll.';
        // scrape one off (a sticker someone put on this car; "who put it on" = you)
        let sc, cw;
        const mine = role === 'placer' || (role === 'owner' && car === 'owned');
        if (role === 'admin') { sc = true; cw = 'Admins scrape any sticker off (and remove them from /carsprayadmin).'; }
        else if (ownerRemove && mine) { sc = true; cw = (role === 'placer' ? 'You put it on' : 'It is your car') + ': by hand, no scraper needed (OwnerRemove). Also from ' + (role === 'placer' ? '/mystickers.' : '/carstickers.'); }
        else if (!scraper) { sc = false; cw = '"You need a scraper": take a Sticker Scraper.'; }
        else if (car === 'owned' && role !== 'owner' && !scrapeJob) { sc = false; cw = '"This is not your car": on someone else\'s car only ScrapeJobs (mechanic, police) scrape with the scraper.'; }
        else { sc = true; cw = 'With the scraper' + (car === 'owned' && role !== 'owner' ? ' and a ScrapeJobs job.' : '.'); }
        const row = (ok, t, w) => `<div class="vd ${ok ? 'yes' : 'no'}"><b>${ok ? 'Yes' : 'No'}</b><div><b>${t}</b><div class="dim">${esc(w)}</div></div></div>`;
        $('wcOut').innerHTML = `<h3>${icon('i-eye')}The answer</h3>` + (note ? `<p class="faint">${esc(note)}</p>` : '') + row(st, 'Put a sticker on', sw) + row(sc, 'Scrape a sticker off', cw);
    }
    pick('wcWho', WHO, () => wcWho, (i) => { wcWho = i; });
    pick('wcCar', CAR, () => wcCar, (i) => { wcCar = i; });
    ['wcOwnerOnly', 'wcUnowned', 'wcOwnerRemove', 'wcScraper'].forEach((id) => { $(id).onchange = paintWhose; });
    paintWhose();

    // ------------------------------------------------------------------------------------------------- garage
    const GAR = [
        { t: 'ESX', d: 'Nothing to do: the owner comes from <code>owned_vehicles</code> through oxmysql (<code>Config.Vehicles.Owners = \'auto\'</code>). Start oxmysql before rklcarspray.' },
        { t: 'QBCore / Qbox', d: 'Nothing to do: the owner comes from <code>player_vehicles</code> (the citizen id) through oxmysql. Start oxmysql before rklcarspray.' },
        { t: 'Another garage', d: 'Fill <code>Vehicles.Custom(plate)</code> in <code>server/vehicles.lua</code>: return the owner\'s character id (the same id your framework uses), <code>false</code> when nobody owns the plate. Keep a copy of your change when you update.',
            c: "function Vehicles.Custom(plate)\n    local row = MySQL.single.await('SELECT owner FROM my_garage WHERE TRIM(plate) = ?', { plate })\n    return row and row.owner or false\nend" },
        { t: 'Standalone', d: 'No garage: <code>Config.Vehicles.Owners = \'none\'</code> (or no oxmysql). Every car is open to everyone and stickers stay until removed.' },
    ];
    tabs('garTabs', GAR, (g) => g.t, (g) => {
        $('garTxt').innerHTML = `<h3>${icon('i-turn')}${esc(g.t)}</h3><p>${g.d}</p>` + (g.c ? `<pre class="code">${esc(g.c)}</pre><button class="btn sm" data-copy="1" style="margin-top:.5rem">Copy</button>` : '');
        $('garTxt').onclick = (e) => { if (e.target.closest('[data-copy]')) copy(g.c); };
    }, 'gar');

    // ------------------------------------------------------------------------------------------------- gang systems
    const GANG = [
        { t: 'QBCore / Qbox gangs', d: 'Nothing to do: <code>PlayerData.gang</code> is the crew (<code>Config.Gangs.Framework</code>), with the gang\'s own name.' },
        { t: 'ESX gangs as jobs', d: 'Nothing to do: the job is a crew (<code>Config.Gangs.Jobs</code>). A <code>ballas</code> job uses <code>ballas</code> designs; a <code>mechanic</code> job uses the shop\'s designs.' },
        { t: 'ESX job2', d: 'Nothing to do: a second job (<code>job2</code>) is read when your ESX build has one (<code>Config.Gangs.Framework</code>).' },
        { t: 'rcore_gangs', d: 'Nothing to do: used when it is started (<code>Config.Gangs.Scripts</code>, the SCRIPTS list in <code>server/gangs.lua</code>).' },
        { t: 'Another gang script', d: 'Fill <code>Gangs.Custom</code> at the bottom of <code>server/gangs.lua</code> (open to edit). It is asked each time a player\'s crews are needed, so it is always up to date:',
            c: "function Gangs.Custom(src, add)\n    local g = exports['my_gangs']:GetPlayerGang(src)      -- your gang script's own export\n    if g and g.name then add(g.name, g.label) end         -- add(name, label): label = what players read\nend",
            more: 'Or tell rklcarspray from your gang script (server side) when a gang loads or changes:',
            c2: "exports.rklcarspray:SetPlayerCrew(source, gang.name, gang.label)   -- joined / loaded\nexports.rklcarspray:SetPlayerCrew(source, nil)                       -- left the gang" },
        { t: 'No gang script', d: 'Give players a crew with an ACE in server.cfg:', c: 'add_ace identifier.license:xxxx rklcarspray.crew.ballas allow' },
    ];
    tabs('gangTabs', GANG, (g) => g.t, (g) => {
        const blk = (c, i) => `<pre class="code">${esc(c)}</pre><button class="btn sm" data-copy="${i}" style="margin-top:.5rem">Copy</button>`;
        $('gangTxt').innerHTML = `<h3>${icon('i-hand')}${esc(g.t)}</h3><p>${g.d}</p>` + (g.c ? blk(g.c, 1) : '') + (g.more ? `<p style="margin-top:.8rem">${g.more}</p>` + blk(g.c2, 2) : '')
            + '<p class="faint" style="margin-top:.6rem">Check with <code>rklcarspray crews &lt;player id&gt;</code> in the server console.</p>';
        $('gangTxt').onclick = (e) => { const b = e.target.closest('[data-copy]'); if (b) copy(b.dataset.copy === '2' ? g.c2 : g.c); };
    }, 'gang');

    // crew key: lower case, only letters, digits, _ and - (server/gangs.lua Gangs.Key)
    function paintKey() {
        const raw = $('ckIn').value;
        const k = raw.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
        $('ckOut').innerHTML = !k || k === 'none' || k === 'unemployed' ? '<span class="dim">Not a crew (empty, none or unemployed).</span>'
            : `Key <code>${esc(k)}</code>, players read <b>${esc(raw.trim() || k)}</b>.`;
    }
    $('ckIn').oninput = paintKey;
    paintKey();

    // ------------------------------------------------------------------------------------------------- admin tour
    tabs('admTabs', D.admin, (a) => a[1], (a) => {
        $('admPic').innerHTML = `<img class="shot" src="img/${a[2]}.webp" alt="/carsprayadmin: ${esc(a[1])}" loading="lazy">`;
        $('admTxt').innerHTML = `<h3>${icon('i-edit')}${esc(a[1])}</h3><p>${esc(a[3])}</p>`;
    });

    // ------------------------------------------------------------------------------------------------- settings finder
    function paintCfg() {
        const q = $('cfgQ').value.trim().toLowerCase();
        const rows = D.config.filter((c) => !q || (c.k + ' ' + c.v + ' ' + c.d).toLowerCase().includes(q));
        $('cfgRows').innerHTML = rows.map((c) => `<tr><td><code>${esc(c.k)}</code></td><td>${esc(c.v)}</td><td>${esc(c.d)}</td></tr>`).join('') || '<tr><td colspan="3" class="dim">Nothing found.</td></tr>';
    }
    $('cfgQ').oninput = paintCfg;
    paintCfg();

    // ------------------------------------------------------------------------------------------------- help wizard
    (function () {
        let path = ['start'];
        function show() {
            const id = path[path.length - 1], n = D.help[id];
            const crumbs = path.length > 1 ? `<div class="path"><button class="btn sm" data-back="1">&larr; Back</button><button class="btn sm" data-reset="1">Start again</button></div>` : '';
            if (n.fix) {
                $('wiz').innerHTML = crumbs + `<div class="fix">${esc(n.fix).replace(/(\/carspray\w*|\/mystickers|\/carstickers|\/carscrape|Config\.\w+(\.\w+)?)/g, '<b>$1</b>')}</div>`;
            } else {
                $('wiz').innerHTML = crumbs + `<div class="q">${esc(n.q)}</div><div class="answers">${n.a.map(([t, to]) => `<button class="btn" data-to="${to}">${icon('i-right')}${esc(t)}</button>`).join('')}</div>`;
            }
        }
        $('wiz').onclick = (e) => {
            const b = e.target.closest('button'); if (!b) return;
            if (b.dataset.to) path.push(b.dataset.to);
            else if (b.dataset.back) path.pop();
            else if (b.dataset.reset) path = ['start'];
            show();
        };
        show();
    })();

    // ------------------------------------------------------------------------------------------------- changelog
    $('log').innerHTML = D.changelog.map(([v, t]) => `<li><span class="tag ${v === D.version ? 'red' : 'ink'}">${esc(v)}</span><span>${esc(t)}</span></li>`).join('');
})();
