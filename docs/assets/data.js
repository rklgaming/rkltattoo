/* RKL Tattoo Studio guide - the words and tables (plain data, no game code) */
window.TG = {
    version: '1.5.0',
    tebex: '',              // the Tebex page of the script: the download buttons use it when it is filled in

    // ---------------------------------------------------------------------------------------------------------
    commands: [
        { cmd: '/tattoo', who: ['everyone'], what: 'The studio menu: go on / off duty, start a session with a customer next to you, tattoo yourself, design the shop, outside station, management, admin.' },
        { cmd: '/selftattoo', who: ['everyone'], what: 'Tattoo yourself. While an artist is on duty: only your arms and the front of your legs. Nobody on duty: anywhere.' },
        { cmd: '/tattoostation', who: ['artist'], what: 'Place an outside station piece by piece: tattoo chairs, beds, a tool cart, lamps. Each piece is out for everybody as soon as you place it. Again = add more.' },
        { cmd: '/tattoostation bed', who: ['artist'], what: 'The same, starting with a tattoo bed.' },
        { cmd: '/tattoostation pack', who: ['artist'], what: 'Pack your whole outside station up.' },
        { cmd: '/tattoodebug', who: ['everyone'], what: 'Shows on screen which of your tattoos are worn (and more in F8). Use it when a tattoo does not show.' },
        { cmd: '/tattoorefresh', who: ['everyone'], what: 'Loads every tattoo picture again and dresses your character again.' },
        { cmd: '/tattoocancel', who: ['everyone'], what: 'Stop the tattoo session you are in.' },
        { cmd: '/settattoo [id] [grade]', who: ['admin', 'console'], what: 'Make a player a tattoo artist or change their grade (0 = Apprentice ... 4 = Studio Owner). They keep their normal job.' },
        { cmd: '/settattoo [id] fire', who: ['admin', 'console'], what: 'Take a player off the artist list.' },
        { cmd: '/tattooadmin', who: ['admin'], what: 'The admin panel: settings, studios, players (edit / remove tattoos), artists, calibration.' },
        { cmd: '/tattooprop x y z rx ry rz', who: ['admin'], what: 'Move the tattoo machine in the artist\'s hand; the numbers for the config are printed in F8.' },
        { cmd: 'rkltattoo', who: ['console'], what: 'Server console: a one-line status (framework, artists, studios, slots in use).' },
        { cmd: 'E in a studio', who: ['everyone'], what: 'Artists: opens the studio menu. Everyone else: calls the artists on duty.' },
    ],
    roles: { everyone: 'Everyone', artist: 'Artists', admin: 'Admins', console: 'Server console' },

    // ---------------------------------------------------------------------------------------------------------
    perms: [
        { k: 'tattoo', label: 'Tattoo customers', what: 'Start sessions and work on customers, use outside stations.' },
        { k: 'library', label: 'Manage the library', what: 'Delete studio pictures, rename them and choose where they may go.' },
        { k: 'hire', label: 'Hire', what: 'Add new artists to the studio.' },
        { k: 'fire', label: 'Fire', what: 'Take artists off the studio.' },
        { k: 'grade', label: 'Promote / demote', what: 'Give artists another grade.' },
        { k: 'salary', label: 'Grades + salaries', what: 'Add / rename grades, change salaries and what each grade may do.' },
        { k: 'funds', label: 'Studio money', what: 'Take money out of / put money into the studio funds.' },
        { k: 'design', label: 'Design the shop', what: 'Place the studio\'s furniture: chairs, beds, carts, stools, lamps, signs, flash walls, seat spots.' },
        { k: 'all', label: 'Everything', what: 'The studio owner: all of the above.' },
    ],
    grades: [
        { grade: 0, label: 'Apprentice', salary: 150, perms: ['tattoo'] },
        { grade: 1, label: 'Artist', salary: 250, perms: ['tattoo'] },
        { grade: 2, label: 'Senior Artist', salary: 350, perms: ['tattoo', 'library'] },
        { grade: 3, label: 'Manager', salary: 450, perms: ['tattoo', 'library', 'hire', 'fire', 'grade', 'design'] },
        { grade: 4, label: 'Studio Owner', salary: 600, perms: ['all'] },
    ],

    // ---------------------------------------------------------------------------------------------------------
    session: [
        { t: 'Ask', img: 'ask', who: 'Artist', text: 'Open /tattoo next to the customer (or target them on a tattoo chair / bed: "Tattoo this customer"), set a starting price and press Ask. The customer gets a card: Accept or Decline (Y / N).' },
        { t: 'Sit or lie down', img: null, who: 'Customer', text: 'The customer sits in the nearest free tattoo chair, or lies on a tattoo bed (face down for back tattoos). Somebody already sitting stays where they are. Everybody around sees it.' },
        { t: 'Draw', img: 'studio', who: 'Artist', text: 'The drawing studio opens. Draw, add text or pictures on any body part. The artist walks next to the chair and works with the tattoo machine in hand.' },
        { t: 'Live look', img: null, who: 'Customer', text: 'The customer sees the tattoo appear on their own body while the artist draws (a lighter preview, every few seconds).' },
        { t: 'Finish & charge', img: 'studio_panel', who: 'Artist', text: 'Choose the finish (fresh, healed, old & faded), set the final price and press Finish & charge.' },
        { t: 'Pay', img: 'pay', who: 'Customer', text: 'The customer gets the bill: Pay or Refuse. Refuse = the artist can change the price or keep working.' },
        { t: 'Saved for everyone', img: null, who: 'Everyone', text: 'Paid: the tattoo is saved on the character and every player sees it. The artist gets their share (30% by default), the rest goes to the studio funds.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    // dots on docs/img/studio.webp (x / y in % of the picture)
    studioSpots: [
        { x: 4.0, y: 36.0, t: 'Camera', d: 'Turn the camera around the customer, go closer / further, front / back, pick a pose (Work, Sit, Stand, Arms up, Flex), take the clothes off (preview only) and switch the studio light on.' },
        { x: 25.0, y: 94.0, t: 'Body parts', d: 'Torso, Head & Neck, Left / Right Arm, Left / Right Leg. Each one is its own canvas that goes all the way round the body part.' },
        { x: 54.4, y: 7.0, t: 'Tools', d: 'Brush, eraser, line, move / size / turn, text, colour picker, scroll around the body, add a picture.' },
        { x: 66.0, y: 64.0, t: 'The canvas', d: 'Draw straight on the body part. The guide lines show front, back, sides and the body regions (chest, ribs, elbow, wrist ...), taken from where the game\'s own tattoos sit.' },
        { x: 62.0, y: 88.0, t: 'Brush + ink', d: 'Liner, Bold, Shader, Dotwork, size, ink amount, softness, mirror (both sides of the body), 15 tattoo inks + any colour.' },
        { x: 92.0, y: 9.0, t: 'Layers', d: 'Drawings, texts and pictures each on their own layer: show / hide, order, copy, delete.' },
        { x: 92.0, y: 40.0, t: 'Layer settings', d: 'Ink amount, look of a picture (ink, black & grey, line art, stencil, no white / black background), size, width, height, turn, mirror, flip.' },
        { x: 92.0, y: 82.0, t: 'Library', d: 'The studio\'s shared pictures. Upload, paste (Ctrl+V) or a link. Pictures can be limited to some body parts.' },
        { x: 82.0, y: 96.5, t: 'Finish + price', d: 'Finish (fresh, healed, old & faded), clear a body part (laser removal), the price and Finish & charge.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    zones: [
        { id: 'torso', label: 'Torso', icon: 'z-torso', self: false, note: 'Chest, stomach, ribs, upper back, back, lower back.' },
        { id: 'head', label: 'Head & Neck', icon: 'z-head', self: false, note: 'Face, throat, neck, nape, temples.' },
        { id: 'larm', label: 'Left Arm', icon: 'z-larm', self: true, note: 'Shoulder, upper arm, bicep, elbow, forearm, wrist, hand.' },
        { id: 'rarm', label: 'Right Arm', icon: 'z-rarm', self: true, note: 'Shoulder, upper arm, tricep, elbow, forearm, wrist, hand.' },
        { id: 'lleg', label: 'Left Leg', icon: 'z-lleg', self: 'front', note: 'Thigh, knee, calf, ankle, foot. Self tattoo: the front only.' },
        { id: 'rleg', label: 'Right Leg', icon: 'z-rleg', self: 'front', note: 'Thigh, knee, calf, ankle, foot. Self tattoo: the front only.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    props: [
        { id: 'chair', name: 'Tattoo chair', model: 'rkltat_chair', d: 'Customers sit here. Shop + outside station.' },
        { id: 'bed', name: 'Tattoo bed', model: 'rkltat_bed', d: 'Customers lie face down or face up (back tattoos). Shop + outside station.' },
        { id: 'cart', name: 'Tool cart', model: 'rkltat_cart', d: 'Inks, bottles, paper towels, a machine. Shop + outside station.' },
        { id: 'lamp', name: 'Work lamp', model: 'rkltat_lamp', d: 'Shop + outside station.' },
        { id: 'stool', name: 'Artist stool', model: 'rkltat_stool', d: 'Shop.' },
        { id: 'sign', name: 'Street sign', model: 'rkltat_sign', d: 'Shop (outside the door).' },
        { id: 'flash', name: 'Flash wall', model: 'rkltat_flash', d: 'Shop (a wall of tattoo designs).' },
        { id: 'machine', name: 'Tattoo machine', model: 'rkltat_machine', d: 'In the artist\'s hand while working.' },
        { id: 'kit', name: 'Tattoo kit', model: 'rkltat_kit', d: 'Lies open in front of a player who tattoos themselves.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    gizmoKeys: [
        ['Click the ground', 'put the piece there'],
        ['Drag an arrow', 'red / green = slide, blue = up / down'],
        ['Turn (R) + drag the ring', 'turn it; Q / E = 15° steps'],
        ['Snap to ground (G)', 'flat on the floor'],
        ['Drag empty space / right-drag', 'look around'],
        ['Mouse wheel', 'zoom'],
        ['Enter', 'Place'],
        ['Backspace', 'Undo last (outside station)'],
        ['Delete', 'Remove (Move / remove)'],
        ['Esc', 'Cancel / Done'],
    ],

    // ---------------------------------------------------------------------------------------------------------
    config: [
        { k: 'Config.Framework', v: "'auto'", d: "'auto' finds Qbox, QBCore or ESX by itself. 'none' = standalone (own artist list, no money)." },
        { k: 'Config.Ace', v: "'rkltattoo.admin'", d: 'Extra admin right for any framework: add_ace group.admin rkltattoo.admin allow' },
        { k: 'Config.Job.Mode', v: "'own'", d: "'own' = the script's own artist list (/settattoo): artists keep their normal job. 'framework' = use your framework's 'tattoo' job instead." },
        { k: 'Config.Job.UseDuty', v: 'true', d: 'Artists go on / off duty. Only on-duty artists count as "an artist is online".' },
        { k: 'Config.DefaultGrades', v: '5 grades', d: 'First start only. After that the boss edits grades, salaries and permissions in game.' },
        { k: 'Config.Payroll.Source', v: "'framework'", d: "'framework' = normal paycheck, 'studio' = paid from the studio funds, 'server' = paid by the script." },
        { k: 'Config.Payroll.IntervalMinutes', v: '15', d: 'How often the script pays salaries (when it pays them).' },
        { k: 'Config.Money.ArtistCut', v: '30', d: '% of every tattoo for the artist; the rest goes to the studio funds. Also in /tattooadmin.' },
        { k: 'Config.Prices', v: 'Min 100, Max 50000, Quote 1500', d: 'Lowest / highest price and the price a new session starts with. Also in /tattooadmin.' },
        { k: 'Config.Self.WhileArtistOnline', v: "'visible'", d: "Self tattoo while an artist is on duty: 'visible' (arms + leg fronts), 'none' or 'any'. Also in /tattooadmin." },
        { k: 'Config.Self.Item', v: 'false', d: "e.g. 'tattoo_kit' to need an item to tattoo yourself (ox_inventory / ESX / QBCore)." },
        { k: 'Config.Self.Price', v: '0', d: 'Ink price for a self tattoo.' },
        { k: 'Config.Studios', v: '1 studio', d: 'First start only. Admins add / move / remove studios in game: /tattooadmin > Studios.' },
        { k: 'Config.RequireStudio', v: 'true', d: 'Artists must be in a studio or next to a tattoo chair to start a session.' },
        { k: 'Config.Canvas.Output', v: '512', d: 'The standard tattoo sharpness. Admins pick 512 / 1024 / 2048 in game.' },
        { k: 'Config.Canvas.MaxUploadKB', v: '900', d: 'Biggest uploaded picture.' },
        { k: 'Config.Canvas.MaxLibrary', v: '200', d: 'Pictures in the studio library.' },
        { k: 'Config.Slots', v: '64', d: 'Tattooed players online at the same time (63 + 1 preview). More: make more slots with the included tool.' },
        { k: 'Config.Furniture', v: '9 pieces', d: 'Chair, bed, cart, stool, lamp, sign, flash wall, seat spot, bed spot.' },
        { k: 'Config.NativeSeats', v: 'true', d: 'The tattoo chair / bed built into the game\'s 6 tattoo shops work as seats.' },
        { k: 'Config.Interact.Mode', v: "'auto'", d: "'auto' = ox_target or qb-target when running, else the E key. 'target' or 'key' to force one." },
        { k: 'Config.Interact.Key / AltKey / LeaveKey', v: 'E / G / X', d: 'Sit / lie face down, lie face up, stand up.' },
        { k: 'Config.Outside.Limits', v: 'chair 3, bed 2, cart 2, lamp 2', d: 'Most of each piece in one artist\'s outside station.' },
        { k: 'Config.Outside.StationRadius', v: '15.0', d: 'Every piece of a station stays this close (metres) to its first piece.' },
        { k: 'Config.Outside.PackOnDutyOff', v: 'true', d: 'Going off duty / leaving packs the station up.' },
        { k: 'Config.Scene.SitOffset / LieOffset', v: 'measured', d: 'Where the customer sits / lies. Measured from the game\'s own data; change only if a custom map chair is odd.' },
        { k: 'Config.Commands', v: 'tattoo, tattooadmin, settattoo, tattoostation', d: 'Rename the commands.' },
        { k: 'Config.HttpBase', v: 'nil', d: 'Leave empty. Only behind a proxy / domain: the address of the server\'s web port, e.g. https://my-domain.com/rkltattoo' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    // troubleshooting: id -> { q, a: [[answer, next id]] } or { fix }
    help: {
        start: { q: 'What is wrong?', a: [
            ['My tattoo does not show in game', 'show1'],
            ['A player was kicked: "latent event packet overflow"', 'kick'],
            ['Pictures do not load / the studio stays on "Opening"', 'web'],
            ['The props (chairs, beds ...) are invisible', 'props'],
            ['The tattoo sits in the wrong place / mirrored', 'calib'],
            ['An uploaded picture looks blurry', 'sharp'],
            ['I cannot start a session', 'session'],
            ['The customer sits too high / low', 'seat'],
        ] },
        show1: { q: 'Type /tattoodebug. What does it say for that body part?', a: [
            ['worn', 'clothes'], ['NOT worn', 'notworn'], ['picture not here yet', 'web'], ['No saved tattoo for this character', 'nosave'],
        ] },
        clothes: { fix: 'The tattoo is on your character. Clothes cover tattoos: look at that body part without a shirt / sleeves (the studio has a "Take clothes off" preview). Still nothing: type /tattoorefresh. If it only shows after /tattoorefresh, tell us your appearance script (illenium-appearance is supported).' },
        notworn: { fix: 'Type /tattoorefresh. Wait 5 seconds. If it is still "NOT worn", another script keeps removing tattoos from your character (a clothing / appearance script): tell us which one you use.' },
        nosave: { fix: 'This character has no saved tattoo, or the session was not paid. Only a paid (or admin) session saves. With a multi-character script, check you are on the right character.' },
        kick: { fix: 'Update to 1.0.2 or newer: pictures no longer go through the game network, they go through the server\'s own web port (like screenshot-basic).' },
        web: { fix: 'Pictures go through the server\'s web port (the same port players join on, usually 30120). It must be reachable from players\' PCs. Behind a proxy / domain: set Config.HttpBase. If the port is blocked, a slow fallback takes over by itself.' },
        props: { fix: 'Restart the server (not only the resource) and rejoin: the props and the tattoo slots are streamed files. The client log must show "loading DLC_ITYP_REQUEST ... rkltattoo_props.ytyp".' },
        calib: { fix: 'Admins: /tattooadmin > Calibrate. A copy of you wears a test pattern (FRONT / BACK / LEFT / RIGHT). Move the sliders until the words sit where they belong and save. Every tattoo on that body part follows.' },
        sharp: { fix: 'One picture covers a whole body part, so a small tattoo gets a small share of it. /tattooadmin > Settings > Tattoo sharpness: Sharp (1024) or Very sharp (2048), then re-save the tattoo. A bigger tattoo is always sharper.' },
        session: { q: 'What does the message say?', a: [
            ['Go on duty first', 'duty'], ['Work in a tattoo studio or next to a tattoo chair', 'where'], ['You are not a tattoo artist', 'artist'],
        ] },
        duty: { fix: 'Open /tattoo and press On duty (or press E in a studio).' },
        where: { fix: 'Stand inside a studio (admins add them in /tattooadmin > Studios), next to a tattoo chair / bed, or set up an outside station: /tattoostation.' },
        artist: { fix: 'An admin types /settattoo [id] [grade] (or the studio owner hires you in Management).' },
        seat: { fix: 'Our chairs / beds and the game\'s own tattoo shops are measured. On a custom map chair: place a Seat spot ON the seat surface (Design the shop). Fine tuning: Config.Scene SpotSitZ / SpotLieZ.' },
    },

    // ---------------------------------------------------------------------------------------------------------
    changelog: [
        ['1.5.0', 'Outside station piece by piece: each piece is out for everybody the moment you place it; up to 3 chairs, 2 beds, 2 carts, 2 lamps; Undo last; Add more. Tattoos are dressed again after joining, spawning and outfit changes. /tattoodebug shows on screen which parts are worn.'],
        ['1.4.0', 'Tattoo sharpness setting: Standard 512, Sharp 1024, Very sharp 2048.'],
        ['1.3.1', 'Resize pictures and text by width only or height only (side handles + sliders).'],
        ['1.3.0', 'Sit / lie down by yourself with ox_target, qb-target or the E key; the chair and bed of the game\'s 6 tattoo shops work out of the box; sit / lie heights measured from the game\'s data.'],
        ['1.2.0', 'Mouse gizmo for Design the shop and outside stations; library pictures can be limited to some body parts.'],
        ['1.1.0', 'Tattoo bed, lying poses, seat / bed spots on map furniture, /tattoostation, own artist list by default (artists keep their job).'],
        ['1.0.x', 'First release: draw and upload tattoos, sessions, grades, salaries, studios, shop design, outside stations, admin panel; pictures over the web port.'],
    ],
};
