/* RKL Spray Paint guide - the interactive parts of this page (guide code only, not the script) */
(function () {
    'use strict';
    const D = window.SG, $ = (id) => document.getElementById(id);
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const icon = (id, cls) => `<svg class="${cls || 'i'}"><use href="#${id}"/></svg>`;
    const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('rklsg_' + k)); localStorage.setItem('rklsg_' + k, JSON.stringify(v)); } catch (e) { return null; } };
    const num = (id, d) => { const v = parseFloat($(id).value); return isFinite(v) ? v : d; };
    const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
    let toastT = 0;
    function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200); }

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
    const INV = {
        ox: { t: 'ox_inventory / Qbox', p: 'Paste into <code>ox_inventory/data/items.lua</code>, inside the big <code>return { ... }</code>, and copy the two pictures to <code>ox_inventory/web/images</code>. Qbox uses ox_inventory: these lines. The uses left on a can show on the item.',
            c: "['spray_can'] = {\n    label = 'Spray Can',\n    weight = 300,\n    stack = false,\n    consume = 0,\n    description = 'Paint your own graffiti. A few sprays per can.',\n    client = { export = 'rklspray.useCan' },\n},\n['spray_cleaner'] = {\n    label = 'Graffiti Cleaner',\n    weight = 200,\n    stack = true,\n    consume = 0,\n    description = 'Sponge and solvent: scrub graffiti off.',\n    client = { export = 'rklspray.useCleaner' },\n}," },
        qb: { t: 'QBCore', p: 'Paste into <code>qb-core/shared/items.lua</code> and copy the pictures to <code>qb-inventory/html/images</code>. The script makes both items usable by itself.',
            c: "spray_can     = { name = 'spray_can',     label = 'Spray Can',        weight = 300, type = 'item', image = 'spray_can.png',     unique = true,  useable = true, shouldClose = true, description = 'Paint your own graffiti.' },\nspray_cleaner = { name = 'spray_cleaner', label = 'Graffiti Cleaner', weight = 200, type = 'item', image = 'spray_cleaner.png', unique = false, useable = true, shouldClose = true, description = 'Scrub graffiti off.' }," },
        esx: { t: 'ESX', p: 'Run once in your database (also in <code>install/esx_items.sql</code>). The script makes both items usable by itself.',
            c: "INSERT INTO `items` (`name`, `label`, `weight`, `rare`, `can_remove`) VALUES\n    ('spray_can', 'Spray Can', 1, 0, 1),\n    ('spray_cleaner', 'Graffiti Cleaner', 1, 0, 1)\nON DUPLICATE KEY UPDATE `label` = VALUES(`label`);" },
    };
    let inv = store('inv') || 'ox';
    function paintInv() {
        $('invTabs').innerHTML = Object.keys(INV).map((k) => `<button class="btn sm${k === inv ? ' on' : ''}" data-i="${k}">${esc(INV[k].t)}</button>`).join('');
        $('invBox').innerHTML = `<p>${INV[inv].p}</p><pre>${esc(INV[inv].c)}</pre><button class="btn sm" data-copy="1" style="margin-top:.5rem">Copy</button>`;
    }
    $('invTabs').onclick = (e) => { e.stopPropagation(); const b = e.target.closest('[data-i]'); if (!b) return; inv = b.dataset.i; store('inv', inv); paintInv(); };
    $('invBox').onclick = (e) => {
        e.stopPropagation();
        if (!e.target.closest('[data-copy]')) return;
        const txt = INV[inv].c;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Copied'), () => toast('Select the text and copy it'));
    };
    paintInv();

    const done = store('install') || {};
    function paintInstall() {
        const items = [...document.querySelectorAll('#instSteps li')];
        items.forEach((li) => li.classList.toggle('done', !!done[li.dataset.k]));
        $('instBar').style.width = Math.round(items.filter((li) => done[li.dataset.k]).length * 100 / items.length) + '%';
    }
    document.querySelectorAll('#instSteps li').forEach((li) => {
        li.onclick = (e) => { if (e.target.closest('pre, button')) return; done[li.dataset.k] = !done[li.dataset.k]; store('install', done); paintInstall(); };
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

    // ------------------------------------------------------------------------------------------------- graffiti styles
    let sty = 0;
    $('styTabs').innerHTML = D.styles.map((s, i) => `<button class="btn sm${i === 0 ? ' on' : ''}" data-s="${i}">${esc(s.t)}</button>`).join('');
    function paintSty() {
        const s = D.styles[sty];
        $('styTabs').querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === sty));
        $('styPic').innerHTML = `<img class="shot" src="img/spray_style_${s.id}.webp" alt="${esc(s.t)} style" loading="lazy">`;
        $('styTxt').innerHTML = `<h3>${icon('i-text')}${esc(s.t)}</h3><p>${esc(s.d)}</p><p class="faint" style="margin-top:.6rem">Style ${sty + 1} of ${D.styles.length}. Shuffle in the studio rolls a new bounce and new drips.</p>`;
    }
    $('styTabs').onclick = (e) => { const b = e.target.closest('[data-s]'); if (!b) return; sty = +b.dataset.s; paintSty(); };
    paintSty();

    // ------------------------------------------------------------------------------------------------- aim keys + spray time
    $('aimKeys').innerHTML = D.aimKeys.map(([k, t]) => `<tr><td><b>${esc(k)}</b></td><td class="dim">${esc(t)}</td></tr>`).join('');
    function paintSprT() {
        // the script: SprayTime x max(0.4, long side) + SprayPerM2 x width x height (shared/util.lua)
        const long = Math.max(0.3, Math.min(3, num('sprW', 1.5))), r = num('sprR', 1);
        const area = long * long * r, sec = Math.max(0.5, 3 * Math.max(0.4, long) + 1.5 * area);
        $('sprT').innerHTML = `a <b>${long.toFixed(1)} x ${(long * r).toFixed(2)} m</b> piece (${area.toFixed(2)} m&sup2;) takes <b>${sec.toFixed(1)} s</b>.`;
    }
    $('sprW').oninput = paintSprT; $('sprR').onchange = paintSprT;
    paintSprT();

    // ------------------------------------------------------------------------------------------------- cleaning pay
    function paintPay() {
        const n = Math.max(0, Math.floor(num('cpN', 0))), young = Math.min(n, Math.max(0, Math.floor(num('cpYoung', 0))));
        const pay = Math.max(0, num('cpPay', 100)), max = Math.max(0, Math.floor(num('cpMax', 10)));
        const older = n - young, paid = max > 0 ? Math.min(older, max) : older, unpaid = n - paid;
        const total = paid * pay;
        $('cpOut').innerHTML = pay <= 0 ? 'CleanPay 0: cleaning pays <b>nothing</b> (off).'
            : `<b>${money(total)}</b> for ${paid} of ${n} sprays.` + (unpaid ? ` <span class="dim">Not paid: ${young ? young + ' too young' : ''}${young && older > paid ? ', ' : ''}${older > paid ? (older - paid) + ' over the hourly limit' : ''}.</span>` : '');
    }
    ['cpN', 'cpYoung', 'cpPay', 'cpMax'].forEach((id) => { $(id).oninput = paintPay; });
    paintPay();

    // ------------------------------------------------------------------------------------------------- gang turf simulator
    // the same rule as server/turf.lua: the most of one crew's designs (at least TurfMin) holds; a tie keeps the holder
    const CREWS = [
        { k: 'ballas', t: 'Ballas', c: '#9b4fd1' },
        { k: 'vagos', t: 'Vagos', c: '#f2c230' },
        { k: 'families', t: 'Families', c: '#3fae5a' },
    ];
    const W = 8, H = 5;
    let crew = 0, cells = [];
    const log = [];
    function resetTurf() {
        cells = [];
        for (let i = 0; i < W * H; i++) cells.push({ tags: [], o: null });
        // a starting map: the Families hold a corner
        cells[W * 3 + 1].tags = [{ c: 2, x: false }, { c: 2, x: false }]; cells[W * 3 + 1].o = 2;
        cells[W * 1 + 6].tags = [{ c: 1, x: false }, { c: 1, x: false }, { c: 1, x: false }]; cells[W * 1 + 6].o = 1;
        log.length = 0;
        log.push('The Families hold a square in the west, the Vagos one in the east.');
    }
    const tfMin = () => Math.max(1, Math.floor(num('tfMin', 2)));
    function holder(cell) {
        const n = CREWS.map(() => 0);
        cell.tags.forEach((t) => { if (!t.x) n[t.c]++; });
        let best = null, bestN = 0, tie = false;
        n.forEach((v, i) => { if (v > bestN) { best = i; bestN = v; tie = false; } else if (v === bestN && v > 0) tie = true; });
        if (bestN < tfMin()) return null;
        if (tie) return cell.o !== null && n[cell.o] === bestN ? cell.o : null;
        return best;
    }
    function settle(i, why) {
        const cell = cells[i], before = cell.o, now = holder(cell);
        if (now === before) return;
        const sq = `square ${String.fromCharCode(65 + Math.floor(i / W))}${(i % W) + 1}`;
        if (now !== null && before !== null) log.unshift(`${CREWS[now].t} took ${sq} from the ${CREWS[before].t}.`);
        else if (now !== null) log.unshift(`${CREWS[now].t} now hold ${sq}.`);
        else log.unshift(`The ${CREWS[before].t} lost ${sq}: nobody holds it${why ? ' (' + why + ')' : ''}.`);
        cell.o = now;
        if (log.length > 7) log.length = 7;
    }
    function paintTurf() {
        $('tfCrews').innerHTML = CREWS.map((c, i) => `<button class="btn sm${i === crew ? ' on' : ''}" data-c="${i}"><i class="sw8" style="background:${c.c}"></i>${esc(c.t)}</button>`).join('');
        $('tfGrid').style.gridTemplateColumns = `repeat(${W}, minmax(0, 1fr))`;
        $('tfGrid').innerHTML = cells.map((cell, i) => {
            const o = cell.o !== null ? CREWS[cell.o] : null;
            const dots = cell.tags.slice(-6).map((t) => `<i class="${t.x ? 'x' : ''}" style="background:${CREWS[t.c].c}"></i>`).join('');
            return `<button class="tc${o ? ' held' : ''}" data-i="${i}" style="${o ? `--h:${o.c}` : ''}" title="${o ? esc(o.t) + ' hold this square' : 'Nobody holds this square'}">${dots}${cell.tags.length > 6 ? `<em>+${cell.tags.length - 6}</em>` : ''}</button>`;
        }).join('');
        $('tfLog').innerHTML = log.map((l) => `<li>${esc(l)}</li>`).join('') || '<li class="dim">Nothing yet.</li>';
    }
    $('tfCrews').onclick = (e) => { const b = e.target.closest('[data-c]'); if (!b) return; crew = +b.dataset.c; paintTurf(); };
    function sprayAt(i) {
        const cell = cells[i];
        if ($('tfCover').checked) {
            // spraying over a rival tag on the same wall crosses it out (TurfCover)
            const rival = cell.tags.find((t) => !t.x && t.c !== crew);
            if (rival) rival.x = true;
        }
        cell.tags.push({ c: crew, x: false });
        settle(i);
    }
    function cleanAt(i) {
        const cell = cells[i];
        if (!cell.tags.length) return;
        cell.tags.pop();
        settle(i, 'a tag was cleaned off');
    }
    $('tfGrid').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (e.shiftKey) cleanAt(i); else sprayAt(i); paintTurf(); };
    $('tfGrid').oncontextmenu = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; e.preventDefault(); cleanAt(+b.dataset.i); paintTurf(); };
    $('tfMin').oninput = () => { cells.forEach((c, i) => settle(i, 'more tags needed')); paintTurf(); };
    $('tfReset').onclick = () => { resetTurf(); paintTurf(); };
    resetTurf(); paintTurf();

    // ------------------------------------------------------------------------------------------------- your gang system (1.3.0)
    const GANG = [
        { t: 'QBCore / Qbox gangs', d: 'Nothing to do: <code>PlayerData.gang</code> is the crew (<code>Config.Gangs.Framework</code>), with the gang\'s own name.' },
        { t: 'ESX gangs as jobs', d: 'Nothing to do: the job is a crew (<code>Config.Gangs.Jobs</code>). A <code>ballas</code> job sprays the <code>ballas</code> designs.' },
        { t: 'ESX job2', d: 'Nothing to do: a second job (<code>job2</code>) for gangs is read when your ESX build has one (<code>Config.Gangs.Framework</code>).' },
        { t: 'rcore_gangs', d: 'Nothing to do: used when it is started (<code>Config.Gangs.Scripts</code>, the SCRIPTS list in <code>server/gangs.lua</code>).' },
        { t: 'Another gang script', d: '<b>Recommended:</b> fill <code>Gangs.Custom</code> at the bottom of <code>server/gangs.lua</code> (not escrowed). rklspray asks it each time it needs a player\'s crews, so it is always up to date. Keep a copy of your change when you update.',
            c: "function Gangs.Custom(src, add)\n    local g = exports['my_gangs']:GetPlayerGang(src)      -- your gang script's own export\n    if g and g.name then add(g.name, g.label) end         -- add(name, label): label = what players read\nend",
            more: 'Or tell rklspray from your gang script (server side) when a player\'s gang loads or changes. A crew set this way is forgotten when the player leaves or rklspray restarts, so also send it on character load and when rklspray starts.',
            c2: "exports.rklspray:SetPlayerCrew(source, gang.name, gang.label)   -- joined / loaded\nexports.rklspray:SetPlayerCrew(source, nil)                       -- left the gang" },
        { t: 'No gang script', d: 'A few players, standalone: give them a crew with an ACE in server.cfg.', c: 'add_ace identifier.license:xxxx rklspray.crew.ballas allow' },
    ];
    let gang = Math.min(GANG.length - 1, store('gang') || 0);
    $('gangTabs').innerHTML = GANG.map((g, i) => `<button class="btn sm${i === gang ? ' on' : ''}" data-g="${i}">${esc(g.t)}</button>`).join('');
    function paintGang() {
        const g = GANG[gang];
        const blk = (c, i) => `<pre class="code">${esc(c)}</pre><button class="btn sm" data-copy="${i}" style="margin-top:.5rem">Copy</button>`;
        $('gangTabs').querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === gang));
        $('gangTxt').innerHTML = `<h3>${icon('i-hand')}${esc(g.t)}</h3><p>${g.d}</p>` + (g.c ? blk(g.c, 1) : '') + (g.more ? `<p style="margin-top:.8rem">${g.more}</p>` + blk(g.c2, 2) : '');
    }
    $('gangTabs').onclick = (e) => { const b = e.target.closest('[data-g]'); if (!b) return; gang = +b.dataset.g; store('gang', gang); paintGang(); };
    $('gangTxt').onclick = (e) => {
        const b = e.target.closest('[data-copy]'); if (!b) return;
        const g = GANG[gang], txt = b.dataset.copy === '2' ? g.c2 : g.c;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Copied'), () => toast('Select the text and copy it'));
    };
    paintGang();
    // crew key: lower case, only letters, digits, _ and - (server/gangs.lua Gangs.Key)
    function paintKey() {
        const raw = $('ckIn').value;
        const k = raw.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
        $('ckOut').innerHTML = !k || k === 'none' || k === 'unemployed' ? '<span class="dim">Not a crew (empty, none or unemployed).</span>'
            : `Key <code>${esc(k)}</code>, players read <b>${esc(raw.trim() || k)}</b>.`;
    }
    $('ckIn').oninput = paintKey;
    paintKey();

    // ------------------------------------------------------------------------------------------------- police
    const DSP = [
        ['auto', 'Auto (default)', 'ps-dispatch, cd_dispatch or qs-dispatch when one of them is started, else our own alert. Nothing to set up.'],
        ['own', 'Own alert', 'A note to every player with a PoliceJobs job (QBCore / Qbox: on duty only) with a sound, and an area on the map for AlertBlipTime (90 s). The area (AlertRadius 60 m) is not centred on the spray, so officers have to look.'],
        ['ps-dispatch', 'ps-dispatch', 'The call is made from the sprayer\'s game with code 10-31 (Config.Police.Code) and your PsJobs job types.'],
        ['cd_dispatch', 'cd_dispatch', 'The call goes to the PoliceJobs jobs with the map icon (Config.Police.Blip, 72 = spray can).'],
        ['qs-dispatch', 'qs-dispatch', 'The call goes to the PoliceJobs jobs. If your dispatch version wants other fields: client/police.lua is open to edit.'],
        ['none', 'None', 'No alert at all, the chance is never rolled. The same as PoliceAlert off in /sprayadmin > Settings.'],
    ];
    let dsp = 0;
    $('dspTabs').innerHTML = DSP.map((d, i) => `<button class="btn sm${i === 0 ? ' on' : ''}" data-d="${i}">${esc(d[1])}</button>`).join('');
    function paintDsp() {
        const d = DSP[dsp];
        $('dspTabs').querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === dsp));
        $('dspTxt').innerHTML = `<h3>${icon('i-eye')}${esc(d[1])}</h3><p>${esc(d[2])}</p><p style="margin-top:.6rem"><code>Config.Police.Dispatch = '${esc(d[0])}'</code></p>`;
    }
    $('dspTabs').onclick = (e) => { const b = e.target.closest('[data-d]'); if (!b) return; dsp = +b.dataset.d; paintDsp(); };
    paintDsp();
    function paintAlert() {
        const n = Math.max(1, Math.floor(num('alN', 3))), p = Math.max(0, Math.min(100, num('alP', 35))) / 100;
        const none = Math.pow(1 - p, n), any = 1 - none;
        $('alOut').innerHTML = `<b>${Math.round(any * 100)} %</b> chance the police hear about at least one of ${n} spray${n > 1 ? 's' : ''}.`
            + `<div class="bar2"><i style="width:${(any * 100).toFixed(1)}%;background:${any > 0.6 ? 'var(--red)' : any > 0.3 ? 'var(--mustard)' : 'var(--teal)'}"></i></div>`
            + `<p class="faint" style="margin-top:.4rem">At most one alert per player every AlertCooldown (120 s), so a fast crew of sprays brings one call, not ${n}.</p>`;
    }
    $('alN').oninput = paintAlert; $('alP').oninput = paintAlert;
    paintAlert();

    // ------------------------------------------------------------------------------------------------- weathering
    function paintWx() {
        // client/world.lua: after WeatherFrom of its life the colour fades to WeatherMin on the last day
        const days = 14, from = 0.6, wmin = 0.35, d = num('wxD', 11), age = d / days;
        const wear = age > from ? Math.max(wmin, 1 - (age - from) / (1 - from) * (1 - wmin)) : 1;
        $('wxOut').innerHTML = `<div class="wxwall"><span style="opacity:${wear.toFixed(2)}">RKL</span></div>`
            + (d >= days ? '<b>Gone</b> after 14 days.' : `<b>${Math.round(wear * 100)} %</b> colour at ${d} day${d === 1 ? '' : 's'} old` + (age <= from ? ' (fresh until day 8.4).' : '.'));
    }
    $('wxD').oninput = paintWx;
    paintWx();

    // ------------------------------------------------------------------------------------------------- admin tour
    let adm = 0;
    $('admTabs').innerHTML = D.admin.map((a, i) => `<button class="btn sm${i === 0 ? ' on' : ''}" data-a="${i}">${esc(a[1])}</button>`).join('');
    function paintAdm() {
        const a = D.admin[adm];
        $('admTabs').querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === adm));
        $('admPic').innerHTML = a[2] ? `<img class="shot" src="img/${a[2]}.webp" alt="/sprayadmin: ${esc(a[1])}" loading="lazy">`
            : `<div class="card" style="min-height:12rem;display:grid;place-items:center;text-align:center"><div>${icon('i-image', 'i')}<p class="dim">The Sprays tab lists the sprays near you or all of them.</p></div></div>`;
        $('admTxt').innerHTML = `<h3>${icon('i-edit')}${esc(a[1])}</h3><p>${esc(a[3])}</p>`;
    }
    $('admTabs').onclick = (e) => { const b = e.target.closest('[data-a]'); if (!b) return; adm = +b.dataset.a; paintAdm(); };
    paintAdm();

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
                $('wiz').innerHTML = crumbs + `<div class="fix">${esc(n.fix).replace(/(\/spray\w*|Config\.\w+(\.\w+)?)/g, '<b>$1</b>')}</div>`;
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
