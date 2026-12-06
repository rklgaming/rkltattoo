/* RKL Tattoo Studio guide - the interactive parts of this page (guide code only, not the script) */
(function () {
    'use strict';
    const D = window.TG, $ = (id) => document.getElementById(id);
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const icon = (id, cls) => `<svg class="${cls || 'i'}"><use href="#${id}"/></svg>`;
    const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('rkltg_' + k)); localStorage.setItem('rkltg_' + k, JSON.stringify(v)); } catch (e) { return null; } };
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
    const done = store('install') || {};
    function paintInstall() {
        const items = [...document.querySelectorAll('#instSteps li')];
        items.forEach((li) => li.classList.toggle('done', !!done[li.dataset.k]));
        $('instBar').style.width = Math.round(items.filter((li) => done[li.dataset.k]).length * 100 / items.length) + '%';
    }
    document.querySelectorAll('#instSteps li').forEach((li) => {
        li.onclick = (e) => { if (e.target.closest('pre')) return; done[li.dataset.k] = !done[li.dataset.k]; store('install', done); paintInstall(); };
    });
    paintInstall();

    // ------------------------------------------------------------------------------------------------- commands
    let who = 'all';
    const whoTag = { everyone: '', artist: 'red', admin: 'mus', console: 'ink' };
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

    // ------------------------------------------------------------------------------------------------- grades
    const allPerms = D.perms.filter((p) => p.k !== 'all');
    const can = (g, k) => g.perms.includes('all') || g.perms.includes(k);
    $('gradeRows').innerHTML = D.grades.map((g, i) => `<tr data-g="${i}" style="cursor:pointer"><td><b>${g.grade}</b> ${esc(g.label)}</td><td>$${g.salary}</td>${allPerms.map((p) => `<td class="c" title="${esc(p.label)}">${can(g, p.k) ? `<span class="yes">&#10004;</span>` : `<span class="no">&middot;</span>`}</td>`).join('')}</tr>`).join('');
    const head = document.querySelector('#roles thead tr');
    head.innerHTML = '<th>Grade</th><th>Salary</th>' + allPerms.map((p) => `<th class="c" title="${esc(p.label)}" data-p="${p.k}" style="cursor:pointer;font-size:.6rem;writing-mode:vertical-rl;transform:rotate(180deg);height:7.5rem">${esc(p.label)}</th>`).join('');
    function showGrade(i) {
        const g = D.grades[i];
        document.querySelectorAll('#gradeRows tr').forEach((tr) => tr.classList.toggle('pick', +tr.dataset.g === i));
        const list = allPerms.filter((p) => can(g, p.k));
        $('permHelp').innerHTML = `<h3>${icon('i-hand')}${esc(g.label)} <span class="tag ink">grade ${g.grade}</span></h3><p>Salary <b>$${g.salary}</b>. ${g.perms.includes('all') ? 'The studio owner: everything.' : ''}</p>
            <ul style="margin:.5rem 0 0;padding-left:1.2rem;color:var(--txt)">${list.map((p) => `<li><b>${esc(p.label)}</b> <span class="dim">- ${esc(p.what)}</span></li>`).join('')}</ul>`;
    }
    $('gradeRows').onclick = (e) => { const tr = e.target.closest('tr'); if (tr) showGrade(+tr.dataset.g); };
    head.onclick = (e) => {
        const th = e.target.closest('[data-p]'); if (!th) return;
        const p = D.perms.find((x) => x.k === th.dataset.p);
        const who2 = D.grades.filter((g) => can(g, p.k)).map((g) => g.label);
        $('permHelp').innerHTML = `<h3>${icon('i-hand')}${esc(p.label)}</h3><p>${esc(p.what)}</p><p>Default: <b>${who2.map(esc).join(', ')}</b>.</p>`;
    };

    // ------------------------------------------------------------------------------------------------- session flow
    let step = 0;
    $('flowBtns').innerHTML = D.session.map((s, i) => `<button class="btn sm" data-s="${i}"><span class="n">${i + 1}</span>${esc(s.t)}</button>`).join('');
    function showStep(i) {
        step = Math.max(0, Math.min(D.session.length - 1, i));
        const s = D.session[step];
        $('flowBtns').querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === step));
        $('flowWho').innerHTML = `<span class="tag ${s.who === 'Artist' ? 'red' : s.who === 'Customer' ? '' : 'mus'}">${esc(s.who)}</span> <span class="faint">step ${step + 1} of ${D.session.length}</span>`;
        $('flowT').textContent = s.t;
        $('flowD').textContent = s.text;
        $('flowPic').innerHTML = s.img ? `<img class="shot" src="img/${s.img}.webp" alt="${esc(s.t)}">` :
            `<div class="pic">${icon(step === 1 ? 'f-bed' : step === 3 ? 'z-torso' : 'f-flash', 'i')}<br>${step === 1 ? 'Everybody around sees the customer sit / lie down.' : step === 3 ? 'The customer sees the work on their own body.' : 'Saved on the character: every player sees it.'}</div>`;
        $('flowPrev').disabled = step === 0;
        $('flowNext').disabled = step === D.session.length - 1;
    }
    $('flowBtns').onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) showStep(+b.dataset.s); };
    $('flowPrev').onclick = () => showStep(step - 1);
    $('flowNext').onclick = () => showStep(step + 1);
    showStep(0);

    // ------------------------------------------------------------------------------------------------- studio hotspots
    const spots = $('spots');
    D.studioSpots.forEach((s, i) => {
        const b = document.createElement('button');
        b.className = 'dot'; b.textContent = i + 1; b.style.left = s.x + '%'; b.style.top = s.y + '%'; b.title = s.t;
        b.onclick = () => {
            spots.querySelectorAll('.dot').forEach((x) => x.classList.toggle('on', x === b));
            $('spotInfo').innerHTML = `<div class="num">${i + 1}</div><div><b>${esc(s.t)}</b><div class="dim">${esc(s.d)}</div></div>`;
        };
        spots.appendChild(b);
    });

    // ------------------------------------------------------------------------------------------------- body map
    let zone = null;
    $('zBtns').innerHTML = D.zones.map((z) => `<button class="btn sm" data-z="${z.id}">${icon(z.icon)}${esc(z.label)}</button>`).join('');
    function paintBody() {
        document.querySelectorAll('#fig .z').forEach((p) => p.classList.toggle('on', p.dataset.z === zone));
        $('zBtns').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.z === zone));
        if (!zone) return;
        const z = D.zones.find((x) => x.id === zone);
        $('zInfo').innerHTML = `<h3>${icon(z.icon)}${esc(z.label)}</h3><p>${esc(z.note)}</p>`;
    }
    $('fig').onclick = (e) => { const p = e.target.closest('.z'); if (p) { zone = p.dataset.z; paintBody(); } };
    $('zBtns').onclick = (e) => { const b = e.target.closest('[data-z]'); if (b) { zone = b.dataset.z; paintBody(); } };
    paintBody();

    // ------------------------------------------------------------------------------------------------- resize demo
    (function () {
        const box = $('rz'), pic = $('rzPic');
        const S = { x: 0, y: 0, s: 1, wx: 1, hy: 1 };
        const BW = 160, BH = 96;               // the picture's own size in px (10rem x 6rem at 16px)
        const hs = {};
        const kinds = { tl: [-1, -1, 'c'], tr: [1, -1, 'c'], br: [1, 1, 'c'], bl: [-1, 1, 'c'], l: [-1, 0, 'wx'], r: [1, 0, 'wx'], t: [0, -1, 'hy'], b: [0, 1, 'hy'] };
        Object.keys(kinds).forEach((k) => {
            const h = document.createElement('div');
            const side = kinds[k][2] !== 'c';
            h.className = 'h' + (side ? ' side ' + (kinds[k][2] === 'wx' ? 'lr' : 'tb') : '');
            h.dataset.k = k; box.appendChild(h); hs[k] = h;
        });
        function paint() {
            const w = BW * S.s * S.wx, h = BH * S.s * S.hy;
            const cx = box.clientWidth / 2 + S.x, cy = box.clientHeight / 2 + S.y;
            pic.style.width = w + 'px'; pic.style.height = h + 'px';
            pic.style.left = (cx - w / 2) + 'px'; pic.style.top = (cy - h / 2) + 'px';
            Object.keys(kinds).forEach((k) => { hs[k].style.left = (cx + kinds[k][0] * w / 2) + 'px'; hs[k].style.top = (cy + kinds[k][1] * h / 2) + 'px'; });
            $('rzS').textContent = Math.round(S.s * 100) + '%'; $('rzW').textContent = Math.round(S.wx * 100) + '%'; $('rzH').textContent = Math.round(S.hy * 100) + '%';
        }
        let drag = null;
        box.addEventListener('pointerdown', (e) => {
            const r = box.getBoundingClientRect();
            const cx = r.left + box.clientWidth / 2 + S.x, cy = r.top + box.clientHeight / 2 + S.y;
            const h = e.target.closest('.h');
            if (h) {
                const k = kinds[h.dataset.k];
                drag = { k: k[2], cx, cy, d0: k[2] === 'c' ? Math.hypot(e.clientX - cx, e.clientY - cy) : Math.abs(k[2] === 'wx' ? e.clientX - cx : e.clientY - cy), v0: k[2] === 'c' ? S.s : S[k[2]] };
            } else if (e.target.closest('.pic')) {
                drag = { k: 'move', x0: e.clientX - S.x, y0: e.clientY - S.y };
            } else return;
            box.setPointerCapture(e.pointerId);
            e.preventDefault();
        });
        box.addEventListener('pointermove', (e) => {
            if (!drag) return;
            if (drag.k === 'move') { S.x = e.clientX - drag.x0; S.y = e.clientY - drag.y0; }
            else if (drag.k === 'c') S.s = Math.max(0.2, Math.min(2.4, drag.v0 * Math.hypot(e.clientX - drag.cx, e.clientY - drag.cy) / Math.max(4, drag.d0)));
            else S[drag.k] = Math.max(0.2, Math.min(3, drag.v0 * Math.abs(drag.k === 'wx' ? e.clientX - drag.cx : e.clientY - drag.cy) / Math.max(4, drag.d0)));
            paint();
        });
        box.addEventListener('pointerup', () => { drag = null; });
        $('rzReset').onclick = () => { S.wx = 1; S.hy = 1; paint(); };
        window.addEventListener('resize', paint);
        paint();
    })();

    // ------------------------------------------------------------------------------------------------- library limits demo
    (function () {
        const Z = D.zones, short = { torso: 'Torso', head: 'Head', larm: 'L arm', rarm: 'R arm', lleg: 'L leg', rleg: 'R leg' };
        let pick = new Set(['larm', 'rarm']);
        const label = (set, sh) => {
            if (!set.size || set.size === Z.length) return sh ? '' : 'Any body part';
            const out = [];
            for (const z of Z) {
                if (!set.has(z.id)) continue;
                if ((z.id === 'larm' || z.id === 'rarm') && set.has('larm') && set.has('rarm')) { if (z.id === 'larm') out.push('Arms'); }
                else if ((z.id === 'lleg' || z.id === 'rleg') && set.has('lleg') && set.has('rleg')) { if (z.id === 'lleg') out.push('Legs'); }
                else out.push(sh ? short[z.id] : z.label);
            }
            return out.join(' + ');
        };
        $('limNow').innerHTML = Z.map((z) => `<option value="${z.id}">${esc(z.label)}</option>`).join('');
        $('limNow').value = 'torso';
        const art = {
            swallow: '<svg class="art"><use href="#swallow"/></svg>',
            rose: '<svg class="art" viewBox="0 0 64 64"><circle cx="32" cy="26" r="12" fill="#c8302a" stroke="#141010" stroke-width="3"/><path d="M32 38v18M32 46l-9-5M32 50l9-6" stroke="#1f6d3a" stroke-width="4" fill="none"/></svg>',
            skull: '<svg class="art" viewBox="0 0 64 64"><path d="M32 8c13 0 22 9 22 21 0 8-4 13-8 16v9H18v-9c-4-3-8-8-8-16C10 17 19 8 32 8z" fill="#141010"/><circle cx="24" cy="30" r="5" fill="#f0e6cf"/><circle cx="40" cy="30" r="5" fill="#f0e6cf"/></svg>',
        };
        function paint() {
            $('limChips').innerHTML = [['all', 'All body parts'], ['arms', 'Both arms'], ['legs', 'Both legs']].map(([k, t]) => {
                const on = k === 'all' ? !pick.size || pick.size === Z.length : k === 'arms' ? pick.has('larm') && pick.has('rarm') && pick.size < Z.length : pick.has('lleg') && pick.has('rleg') && pick.size < Z.length;
                return `<button class="btn sm${on ? ' on' : ''}" data-q="${k}">${t}</button>`;
            }).join('') + Z.map((z) => `<button class="btn sm${pick.has(z.id) && pick.size < Z.length ? ' on' : ''}" data-zz="${z.id}">${icon(z.icon)}${esc(z.label)}</button>`).join('');
            const now = $('limNow').value;
            const items = [{ n: 'Swallow (yours)', set: pick, a: 'swallow' }, { n: 'Rose', set: new Set(['torso']), a: 'rose' }, { n: 'Skull', set: new Set(), a: 'skull' }];
            $('limThumbs').innerHTML = items.map((it) => {
                const fits = !it.set.size || it.set.size === Z.length || it.set.has(now);
                const tag = label(it.set, true);
                return `<div><div class="thumb${fits ? '' : ' off'}" title="${esc(it.n)}">${art[it.a]}${tag ? `<span class="lt">${esc(tag)}</span>` : ''}</div><div class="faint" style="text-align:center;margin-top:.3rem">${esc(it.n)}</div></div>`;
            }).join('');
            const mine = !pick.size || pick.size === Z.length || pick.has(now);
            $('limTxt').innerHTML = `Swallow: <b>${esc(label(pick, false))}</b>. ${mine ? 'It can go on the ' + esc(Z.find((z) => z.id === now).label) + '.' : 'Greyed out on the ' + esc(Z.find((z) => z.id === now).label) + ': "is for ' + esc(label(pick, false)) + ' only".'}`;
        }
        $('limChips').onclick = (e) => {
            const q = e.target.closest('[data-q]'), zb = e.target.closest('[data-zz]');
            if (q) {
                if (q.dataset.q === 'all') pick = new Set();
                else { const [a, b] = q.dataset.q === 'arms' ? ['larm', 'rarm'] : ['lleg', 'rleg']; if (pick.has(a) && pick.has(b)) { pick.delete(a); pick.delete(b); } else { pick.add(a); pick.add(b); } }
            } else if (zb) { const k = zb.dataset.zz; if (pick.has(k)) pick.delete(k); else pick.add(k); }
            if (pick.size === Z.length) pick = new Set();
            paint();
        };
        $('limNow').onchange = paint;
        paint();
    })();

    // ------------------------------------------------------------------------------------------------- sharpness
    (function () {
        const T = [
            [512, 'Standard (512)', '195 px wide in game: small text is hard to read. Least memory.'],
            [1024, 'Sharp (1024)', '389 px wide in game: small text becomes readable.'],
            [2048, 'Very sharp (2048)', '778 px wide in game: crisp pictures and text.'],
        ];
        $('shTabs').innerHTML = T.map(([v, t], i) => `<button class="btn sm${i ? '' : ' on'}" data-v="${v}">${t}</button>`).join('');
        function show(v) {
            const t = T.find((x) => x[0] === v);
            $('shTabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', +b.dataset.v === v));
            $('shImg').src = `img/sharp_${v}.webp`;
            $('shCap').textContent = `The same uploaded picture (a 1024 px file, placed at the normal size) as it is saved at ${t[1]}: ${t[2]}`;
            $('cS').value = String(v); calc();
        }
        function calc() {
            const p = Math.max(1, Math.min(200, +$('cP').value || 1)), z = Math.max(1, Math.min(6, +$('cZ').value || 1)), s = +$('cS').value;
            const mbEach = (s / 512) ** 2;                        // 512 = 1 MB, 1024 = 4 MB, 2048 = 16 MB
            const mb = p * z * mbEach;
            const pct = Math.min(100, mb / 1024 * 100);
            const col = mb < 256 ? 'var(--teal)' : mb < 768 ? 'var(--mustard)' : 'var(--red)';
            $('cOut').innerHTML = `About <b>${mb >= 1024 ? (mb / 1024).toFixed(1) + ' GB' : Math.round(mb) + ' MB'}</b> of graphics memory on each player's PC for tattoos.
                <div class="bar2"><i style="width:${pct}%;background:${col}"></i></div><span class="faint">${mb < 256 ? 'Fine for any PC.' : mb < 768 ? 'OK for most PCs; low-end PCs may notice.' : 'A lot: pick a lower sharpness.'}</span>`;
        }
        $('shTabs').onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) show(+b.dataset.v); };
        ['cP', 'cZ'].forEach((id) => { $(id).oninput = calc; });
        $('cS').onchange = () => show(+$('cS').value);
        show(512);
    })();

    // ------------------------------------------------------------------------------------------------- gizmo tabs + props
    (function () {
        const T = [
            ['gizmo', 'Place a piece', 'Click the ground or drag the arrows, turn it, Snap to ground, Place. (Browser preview: in game the real piece stands where the coloured box is.)'],
            ['gizmopick', 'Move / remove', 'Click a piece (or a spot marker), move / turn it, then Save, Remove or Choose another. Done when finished. (Browser preview: in game you see your shop.)'],
            ['station', 'Outside station', 'Pick Chair / Bed / Cart / Lamp at the bottom, Place: out for everybody at once, the next one follows the mouse.'],
            ['gizmo_tilt', 'Lean it (1.15.0)', 'In Turn the red and green rings lean the piece, or type X / Y / Z in degrees. Fit slope leans it like the ground under it, Level stands it straight again.'],
        ];
        $('gzTabs').innerHTML = T.map(([k, t], i) => `<button class="btn sm${i ? '' : ' on'}" data-k="${k}">${t}</button>`).join('');
        $('gzTabs').onclick = (e) => {
            const b = e.target.closest('[data-k]'); if (!b) return;
            const t = T.find((x) => x[0] === b.dataset.k);
            $('gzTabs').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
            $('gzImg').src = `img/${t[0]}.webp`; $('gzCap').textContent = t[2];
        };
        $('gzCap').textContent = T[0][2];
        $('gzKeys').innerHTML = D.gizmoKeys.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td class="dim">${esc(b)}</td></tr>`).join('');
        $('props').innerHTML = D.props.map((p) => `<div class="prop"><div class="im"><img src="img/prop_${p.id}.webp" alt="${esc(p.name)}" loading="lazy"></div><div class="t"><b>${esc(p.name)}</b><code>${esc(p.model)}</code><span>${esc(p.d)}</span></div></div>`).join('');
    })();

    // ------------------------------------------------------------------------------------------------- station planner
    (function () {
        const yard = $('yard'), W = 24, H = 14, R = 15;
        const kinds = [['chair', 'Tattoo chair', 'f-chair', 3], ['bed', 'Tattoo bed', 'f-bed', 2], ['booth', 'Changing booth', 'f-booth', 1], ['cart', 'Tool cart', 'f-cart', 2], ['lamp', 'Work lamp', 'f-lamp', 2]];
        let cur = 'chair', placed = [], msgT = 0;
        const me = { x: W / 2, y: H * 0.86 };
        const count = (k) => placed.filter((p) => p.k === k).length;
        const room = (k) => count(k) < kinds.find((x) => x[0] === k)[3];
        function say(t, bad) { const m = $('yardMsg'); m.textContent = t; m.classList.add('show'); m.classList.toggle('bad', !!bad); clearTimeout(msgT); msgT = setTimeout(() => m.classList.remove('show'), 1800); }
        function paint() {
            $('pal').innerHTML = kinds.map(([k, t, ic, max]) => `<button class="btn sm${k === cur ? ' on' : ''}${count(k) >= max ? ' full' : ''}" data-k="${k}"><span class="row" style="gap:.4rem">${icon(ic)}${t}</span><small>${count(k)} / ${max}</small></button>`).join('');
            yard.querySelectorAll('.pc, .ring').forEach((n) => n.remove());
            if (placed.length) {
                const f = placed[0], ring = document.createElement('div');
                ring.className = 'ring';
                ring.style.left = (f.x / W * 100) + '%'; ring.style.top = (f.y / H * 100) + '%';
                ring.style.width = (2 * R / W * 100) + '%'; ring.style.height = (2 * R / H * 100) + '%';
                yard.appendChild(ring);
            }
            placed.forEach((p, i) => {
                const n = document.createElement('div');
                n.className = 'pc ' + p.k + (i === placed.length - 1 && p.fresh ? ' new' : '');
                n.style.left = (p.x / W * 100) + '%'; n.style.top = (p.y / H * 100) + '%';
                n.innerHTML = icon(kinds.find((x) => x[0] === p.k)[2]);
                yard.appendChild(n);
                p.fresh = false;
            });
            $('yUndo').disabled = !placed.length;
        }
        $('pal').onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; if (!room(b.dataset.k)) return say('No more of those in one station', true); cur = b.dataset.k; paint(); };
        yard.onclick = (e) => {
            const r = yard.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
            if (!cur || !room(cur)) return say('Your station is full: Undo last or Pack up', true);
            if (Math.hypot(x - me.x, y - me.y) > 9) return say('Too far from you: bring it closer', true);
            if (placed.length && Math.hypot(x - placed[0].x, y - placed[0].y) > R) return say('Keep your station together (15 m)', true);
            placed.push({ k: cur, x, y, fresh: true });
            say(kinds.find((k) => k[0] === cur)[1] + ' placed - everyone sees it');
            if (!room(cur)) { const nx = kinds.find((k) => room(k[0])); cur = nx ? nx[0] : null; }
            paint();
        };
        $('yUndo').onclick = () => { const p = placed.pop(); if (p) { if (!cur) cur = p.k; say('Last piece taken away'); } paint(); };
        $('yPack').onclick = () => { placed = []; cur = 'chair'; say('Station packed up'); paint(); };
        paint();
    })();

    // ------------------------------------------------------------------------------------------------- sit / lie
    (function () {
        const T = {
            target: ['With ox_target / qb-target', `<p>Found by itself. Aim at a chair or bed:</p><ul><li><b>Sit down</b> (chair)</li><li><b>Lie face down</b> / <b>Lie face up</b> (bed)</li><li><b>Turn round</b> - head to the other end</li><li><b>Stand up</b></li><li>Artists, on a seat somebody uses: <b>Tattoo this customer</b></li></ul>`],
            key: ['With the E key', `<p>No target script (or <code>Config.Interact.Mode = 'key'</code>). Walk up to it:</p><ul><li><kbd>E</kbd> sit down / lie face down</li><li><kbd>G</kbd> lie face up</li><li>Artists next to an occupied seat: <kbd>E</kbd> tattoo that customer</li></ul>`],
            seated: ['While sitting / lying', `<p>Works in every mode:</p><ul><li><kbd>X</kbd> stand up</li><li>On a bed: <kbd>E</kbd> turn over, <kbd>G</kbd> turn round</li></ul><p class="faint">If something else gets you up (an emote, a car ...), the seat is given back by itself.</p>`],
        };
        $('sitTabs').innerHTML = Object.keys(T).map((k, i) => `<button class="btn sm${i ? '' : ' on'}" data-k="${k}">${T[k][0]}</button>`).join('');
        function show(k) { $('sitTabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); $('sitBox').innerHTML = `<h3>${icon('f-chair')}${T[k][0]}</h3>${T[k][1]}`; }
        $('sitTabs').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) show(b.dataset.k); };
        show('target');
        $('shopRows').innerHTML = (window.TG_SHOPS || []).map((s) => `<tr><td><b>${esc(s.shop)}</b></td><td>${icon(s.k === 'bedspot' ? 'f-bed' : 'f-chair')} ${esc(s.what)}</td><td>${s.x.toFixed(2)}, ${s.y.toFixed(2)}, ${s.z.toFixed(2)}</td><td><button class="btn sm" data-c="vector3(${s.x.toFixed(2)}, ${s.y.toFixed(2)}, ${s.z.toFixed(2)})">Copy</button></td></tr>`).join('');
        $('shopRows').onclick = (e) => {
            const b = e.target.closest('[data-c]'); if (!b) return;
            const t = b.dataset.c;
            (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Copied: ' + t), () => toast(t));
        };
    })();

    // ------------------------------------------------------------------------------------------------- admin tour
    (function () {
        const T = [
            ['settings', 'Settings', 'admin', 'Prices (lowest, highest, starting), the artist\'s %, the studio / chair rule, outside stations on / off, the tattoo sharpness, and the Tattoo Supply (on / off, machine and ink prices).'],
            ['extras', 'Extras', 'extras', '1.15.0: the self tattoo price, Show design (the customer says yes first), the flash wall, healing (hours) + the aftercare cream (price, % it takes off), ratings + portfolio, crew / gang designs and the Discord sales log (Send a test). 1.16.0 Lettering: artists import fonts / save text designs (on / off, biggest font, most fonts, most designs). 1.17.0: Ink care (ageing, touch-up price, laser price + visits, only by laser), Bookings (limit, days), Gift vouchers (value), Walk-in customers (minutes, pay, tip). All saved in game and working at once.'],
            ['studios', 'Studios', 'studio_rules', 'Add a studio where you stand, rename it, its size (radius), a map blip, move it, remove it; each row shows its artists and money. Rules = what that studio may tattoo: free drawing, own pictures, game tattoos + which collections, which body parts, its own prices and game tattoo %.'],
            ['game', 'Game tattoos', 'admin_game', 'Game tattoos on / off, the game tattoo shop (no artist on duty) on / off, the price as a % of the game\'s own price, the lowest price, and an own price for a whole collection. The table shows each collection\'s tattoos and prices now.'],
            ['players', 'Players', null, 'Everybody online with their tattoos: edit anybody\'s tattoos (no asking, no payment) or remove all tattoos of a player (drawn and game tattoos).'],
            ['artists', 'Artists', null, 'The same as /settattoo: make someone an artist in a studio, change the grade, fire.'],
            ['calib', 'Calibrate', 'calib', 'A copy of you wears a test pattern (FRONT / BACK / LEFT / RIGHT, body regions, UP). If the words do not sit where they belong, move the sliders (around, up / down, width, height, mirror, upside down) and save. Every tattoo on that body part follows. Do it once after the first install if tattoos sit wrong.'],
        ];
        $('admTabs').innerHTML = T.map(([k, t], i) => `<button class="btn sm${i ? '' : ' on'}" data-k="${k}">${t}</button>`).join('');
        function show(k) {
            const t = T.find((x) => x[0] === k);
            $('admTabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.k === k));
            $('admPic').innerHTML = t[2] ? `<img class="shot" src="img/${t[2]}.webp" alt="${esc(t[1])}">` : `<img class="shot" src="img/admin.webp" alt="The admin panel" style="opacity:.55">`;
            $('admTxt').innerHTML = `<h3>${icon('i-edit')}${esc(t[1])}</h3><p>${esc(t[3])}</p>`;
        }
        $('admTabs').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) show(b.dataset.k); };
        show('settings');
    })();

    // ------------------------------------------------------------------------------------------------- picture tabs (game tattoos, studios)
    document.querySelectorAll('[data-pictabs]').forEach((box) => {
        const img = box.querySelector('img.shot'), cap = box.querySelector('.cap');
        box.querySelectorAll('[data-pic]').forEach((b) => {
            b.onclick = () => {
                box.querySelectorAll('[data-pic]').forEach((x) => x.classList.toggle('on', x === b));
                img.src = 'img/' + b.dataset.pic + '.webp';
                img.alt = b.textContent;
                if (cap) cap.textContent = b.dataset.cap || '';
            };
        });
    });

    // ------------------------------------------------------------------------------------------------- config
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
                $('wiz').innerHTML = crumbs + `<div class="fix">${esc(n.fix).replace(/(\/tattoo\w*|Config\.\w+(\.\w+)?)/g, '<b>$1</b>')}</div>`;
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

    // ------------------------------------------------------------------------------------------------- 1.17.0 walk-in pay (server/walkins.lua score)
    (function () {
        const SIZES = { small: [0.003, 0.035], medium: [0.02, 0.09], big: [0.06, 1.0] };
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
        const money = (n) => '$' + Math.floor(n).toLocaleString('en-US');
        function calc() {
            const want = $('wkWant').value, style = $('wkStyle').value, cov = Number($('wkDid').value), col = Number($('wkInk').value);
            const secs = Number($('wkTime').value), extra = Number($('wkExtra').value);
            const base = Math.max(0, Math.floor(Number($('wkPay').value) || 0)), tipPct = clamp(Math.floor(Number($('wkTip').value) || 0), 0, 500);
            const cutPct = clamp(Number($('wkCut').value) || 0, 0, 100);
            const r = SIZES[want];
            const sizeS = cov >= r[0] && cov <= r[1] ? 1 : (cov >= r[0] * 0.5 && cov <= r[1] * 1.6 ? 0.6 : 0.25);
            const styleS = style === 'colour' ? (col >= 0.25 ? 1 : col >= 0.1 ? 0.6 : 0.2) : (col <= 0.12 ? 1 : col <= 0.3 ? 0.6 : 0.2);
            const timeS = secs >= 75 ? 1 : secs >= 40 ? 0.6 : 0.2;
            const s = (sizeS * 0.4 + styleS * 0.35 + timeS * 0.25) * (extra > 0 ? 0.7 : 1);
            const pay = s < 0.45 ? Math.floor(base * 0.6) : base;
            const tip = Math.floor(base * tipPct / 100 * clamp((s - 0.5) / 0.45, 0, 1));
            const total = pay + tip, cut = Math.floor(total * cutPct / 100);
            const feel = s >= 0.85 ? 'loves it' : s >= 0.6 ? 'is happy with it' : s >= 0.45 ? 'is OK with it' : 'is not happy with it';
            $('wkOut').innerHTML = `The walk-in <b>${feel}</b> (${Math.round(s * 100)}%): pays <b>${money(total)}</b>` + (tip ? ` (${money(pay)} + ${money(tip)} tip)` : '') +
                `. You get <b>${money(cut)}</b>, the studio ${money(total - cut)}.`;
        }
        ['wkWant', 'wkStyle', 'wkDid', 'wkInk', 'wkTime', 'wkExtra', 'wkPay', 'wkTip', 'wkCut'].forEach((id) => $(id).addEventListener('input', calc));
        calc();
    })();

    // a link to a section (#station ...) lands on it after the pictures above it have loaded
    window.addEventListener('load', () => {
        const t = location.hash && document.querySelector(location.hash);
        if (t) { document.documentElement.style.scrollBehavior = 'auto'; t.scrollIntoView(); document.documentElement.style.scrollBehavior = ''; markNav(); }
    });

    // ------------------------------------------------------------------------------------------------- changelog
    $('log').innerHTML = D.changelog.map(([v, t]) => `<li><span class="tag ${v === D.version ? 'red' : 'ink'}">${esc(v)}</span><span>${esc(t)}</span></li>`).join('');
})();
