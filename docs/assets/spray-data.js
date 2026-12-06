/* RKL Spray Paint guide - the words and tables (plain data, no game code) */
window.SG = {
    version: '1.4.0',
    tebex: '',              // the Tebex page of the script: the download buttons use it when it is filled in

    // ---------------------------------------------------------------------------------------------------------
    roles: { everyone: 'Everyone', admin: 'Admins', console: 'Server console' },
    commands: [
        { cmd: '/spray', who: ['admin'], what: 'Open the spray studio without a can (to test, or for events).' },
        { cmd: '/spray', who: ['everyone'], what: 'Only when the items are off (Config.Item.Required = false): opens the studio for everyone. With items, players use the Spray Can from the inventory.' },
        { cmd: 'Use a Spray Can', who: ['everyone'], what: 'From the inventory: the studio opens. Draw, press SPRAY IT and aim. A can holds a few sprays (Settings > CanUses), shown on the item.' },
        { cmd: '/sprayclean', who: ['everyone'], what: 'Scrub off the spray you look at. Your own sprays: always. Other people\'s sprays: with the Graffiti Cleaner item (it can pay: see Cleaning pay).' },
        { cmd: 'Use a Graffiti Cleaner', who: ['everyone'], what: 'From the inventory: the same as /sprayclean, with the sponge in your hand.' },
        { cmd: '/mysprays', who: ['everyone'], what: 'Your sprays: show one on the map or remove it.' },
        { cmd: '/sprayturf', who: ['everyone'], what: 'Who holds the area you stand in, the tags there, every crew\'s areas and how to take one.' },
        { cmd: '/sprayperf', who: ['everyone'], what: '5 seconds: how many sprays are drawn near you and how long it takes (F8).' },
        { cmd: '/sprayadmin', who: ['admin'], what: 'The admin panel: Settings, Sprays (near / all: remove, go to, remove a player\'s, remove in a radius, save as a crew design), Zones (no-spray zones + legal walls), Crew designs, Turf (crew colours), Discord log.' },
        { cmd: '/sprayhand', who: ['admin'], what: 'Move the can, the sponge and the paint mist in the hand, live; saved for everyone.' },
        { cmd: 'rklspray', who: ['console'], what: 'Server console: sprays, players, framework, the pictures folder, turf, police mode, where crews come from.' },
        { cmd: 'rklspray crews <id>', who: ['console'], what: 'The crews (and their names) rklspray sees for a player: check that your gang system is connected.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    // the studio (spray_studio.webp, 1600 x 900): x / y in % of the picture
    spots: [
        { x: 11.4, y: 44, t: 'Tools', d: 'Spray (B), Fat cap (F), Marker (M), Splatter (S), Line (L), Fill (G), Eraser (E), Pick a colour (I), Move (V); then Text (T) and Picture. The spray is soft like a real can; the fat cap is wide and thick.' },
        { x: 26, y: 15, t: 'Size, flow and drips', d: 'Size and Flow (how much paint) of the brush. Drips: the paint runs down after each stroke, like a can held too long.' },
        { x: 52, y: 15, t: 'Colours', d: '16 spray colours (Config.Palette) and any colour you like (the big square).' },
        { x: 67, y: 15, t: 'Undo, redo, clear', d: 'Ctrl+Z, Ctrl+Y, or clear everything.' },
        { x: 36, y: 9, t: 'Shape', d: 'The shape of the piece: square, 4:3, 3:4, 2:1, 1:2, 3:1 (long ones for a wall or the road).' },
        { x: 59, y: 9, t: 'Preview on a wall', d: 'Try the piece on brick, concrete or the road (or a clear background). Only a preview: the real wall is wherever you aim.' },
        { x: 43, y: 52, t: 'The canvas', d: 'Draw here. A text or picture layer shows a dashed frame: drag it, turn it and size it with the Move tool.' },
        { x: 81.5, y: 21, t: 'Layers', d: 'Up to 16 layers: paint, text and pictures. Add, copy, up, down, delete, hide.' },
        { x: 84, y: 55, t: 'Text + graffiti styles', d: 'The words, one of 21 street fonts and one-click graffiti styles (Clean, Tag, Bubble, Wild, Stencil, Drippy, Spray, Marker, Cholo, Handstyle, Brush, Shuffle), then bounce, fat letters, drips, overspray, outline, a 3D block, fade to a second colour and shine.' },
        { x: 69, y: 91, t: 'On the wall', d: 'How big the piece is in the world (the long side, 0.3 - 3 m by default). The mouse wheel changes it while you aim too.' },
        { x: 85, y: 91, t: 'SPRAY IT', d: 'Closes the studio and starts aiming: the piece shows where it lands. Left click sprays (with the can animation and the mist), right click cancels. Admins also get Save as design next to it.' },
    ],

    // the graffiti text styles (spray_style_<id>.webp)
    styles: [
        { id: 'clean', t: 'Clean', d: 'Bold, slanted letters with a thick outline, a 3D block behind and a shine. Your own font.' },
        { id: 'tag', t: 'Tag', d: 'A quick handstyle (Sedgwick Ave): bouncing letters and drips running down. For the name you write everywhere.' },
        { id: 'bubble', t: 'Bubble', d: 'Fat round letters with an outline, a 3D block, a shine and a soft overspray halo: the classic throw-up.' },
        { id: 'wild', t: 'Wild', d: 'Wild style (Sedgwick Ave Display): letters jump up and down, fat, with drips, a big block and overspray.' },
        { id: 'stencil', t: 'Stencil', d: 'Army stencil letters (Black Ops One) with the cuts of a real stencil and a lot of overspray around them.' },
        { id: 'drippy', t: 'Drippy', d: 'Wet paint letters (Rubik Wet Paint) dripping from every letter.' },
        { id: 'spray', t: 'Spray', d: 'Soft sprayed letters (Rubik Spray Paint) with a misty overspray and a few drips.' },
        { id: 'marker', t: 'Marker', d: 'A thick marker hand (Permanent Marker) with drips: for writing on doors, poles and bins.' },
        { id: 'cholo', t: 'Cholo', d: 'Old English blackletter (UnifrakturMaguntia) with a gold shine and a 3D block: classic LA gang lettering for a crew name.' },
        { id: 'hand', t: 'Handstyle', d: 'A fast marker tag (Rock Salt), bouncing and dripping: the handstyle you leave on every pole.' },
        { id: 'brush', t: 'Brush', d: 'A brush script (Kaushan Script) with an outline, a block and a soft overspray: for a name with flow.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    aimKeys: [
        ['Look at a surface', 'The piece shows where it lands (a wall, the road, a pole, a car park). The line under it says Ready (and when it goes over another spray), or what to do: aim at a wall, stand in front of it, not on people or cars.'],
        ['Mouse wheel', 'Size (the long side in metres).'],
        ['Shift + wheel, or Q / E', 'Turn the piece.'],
        ['Left click / Enter', 'Spray: the can animation, the mist in the colour of the piece and the hiss. Takes SprayTime + SprayPerM2 per m².'],
        ['Right click / Backspace / Esc', 'Cancel: nothing is sprayed and the can is not used. Walking off (more than 1 m) while spraying cancels too.'],
        ['Uneven surfaces', 'Poles, corners and kerbs are covered by up to 4 x 4 pieces that follow the surface.'],
    ],

    // ---------------------------------------------------------------------------------------------------------
    // the admin panel tour: [tab, title, picture, text]
    admin: [
        ['set', 'Settings', 'spray_admin_set', 'Every number of the script, in groups: rules (spraying on, own pictures, players removing their own, sprays per player / on the server, sizes, spray time, cooldown, lifetime, uses per can, cleaning time), drawing (distance, how many, sharp ones, night and indoor shade, weathering), sound, police, turf and cleaning pay. Saved on the server, no restart. Double click a value to reset it.'],
        ['sprays', 'Sprays', null, 'Sprays near you or all of them: go to one, remove it, remove every spray of a player or every spray in a radius, or save one as a crew design.'],
        ['zones', 'Zones', 'spray_admin_zones', 'No-spray zones (nobody can spray there, e.g. hospitals) and legal walls (spraying there never calls the police). Add one where you stand with a radius; the ones from config.lua are shown too.'],
        ['designs', 'Crew designs', 'spray_admin_designs', 'The saved crew designs: rename, change the crew (pick one of the crews your gang system has, or type a gang / job name; several with commas, empty = everyone) or remove. The tab also says where crews come from on your server. Sprays already on walls stay.'],
        ['turf', 'Turf', 'spray_admin_turf', 'Every crew with its areas and tags. Pick a crew\'s colour on the map, or remove all sprays of a crew.'],
        ['discord', 'Discord log', 'spray_admin_discord', 'Paste a Discord webhook link and pick what is posted: new sprays (with the picture), sprays cleaned off by others and admin removals, turf changes. Save, then Test. The link stays on the server.'],
    ],

    // ---------------------------------------------------------------------------------------------------------
    config: [
        { k: 'Config.Locale', v: "'en'", d: "'en' English or 'tl' Tagalog (locales/)." },
        { k: 'Config.Framework', v: "'auto'", d: 'Qbox, then QBCore, then ESX, else standalone. Used for admins, the character id and name, the items, jobs and gangs.' },
        { k: 'Config.Ace / AdminGroups', v: "'rklspray.admin'", d: 'Admins: the framework admin groups (ESX owner / admin / superadmin, QBCore + Qbox god / admin) and anyone with this ACE.' },
        { k: 'Config.HttpBase', v: "''", d: 'Leave empty. Only behind a proxy / domain: the address of the server\'s web port, e.g. https://my.host/rklspray' },
        { k: 'Config.Commands', v: 'spray, sprayclean ...', d: 'The command names: Spray, Clean, Mine, Admin, Hand, Perf, Turf.' },
        { k: 'Config.Gangs', v: 'Framework / Jobs / Scripts: on', d: 'Where crews come from: QBCore / Qbox gangs and ESX job2, the job, gang scripts in server/gangs.lua (rcore_gangs built in). Any other gang script: Gangs.Custom or SetPlayerCrew (see Your gang system).' },
        { k: 'Config.Item.Required', v: 'true', d: 'false = no items at all: /spray opens the studio for everyone, cans never run out, anyone cleans anything.' },
        { k: 'Config.Item.Name / Cleaner', v: "'spray_can' / 'spray_cleaner'", d: 'The item names. Cleaner \'\' = anyone can clean other people\'s sprays.' },
        { k: 'Config.Storage.Folder', v: "'saved'", d: 'Where the pictures are kept: saved = <resource>/saved/pictures, or a full path. Every spray and setting is in the server\'s own KVP store (no database).' },
        { k: 'Enabled / Uploads / OwnerRemove', v: 'on / on / on', d: 'Settings (in game): spraying, own pictures (file / link / Ctrl+V), players removing their own sprays.' },
        { k: 'MaxPerPlayer / MaxTotal', v: '15 / 3000', d: 'Sprays one character can have at once (admins: no limit) / on the whole server.' },
        { k: 'MinSize / MaxSize', v: '0.3 / 3.0 m', d: 'The long side of a spray.' },
        { k: 'SprayTime / SprayPerM2', v: '3 s / 1.5 s', d: 'Seconds to spray a 1 m picture, plus seconds per square metre.' },
        { k: 'Cooldown', v: '15 s', d: 'Between two sprays of one player.' },
        { k: 'LifetimeDays', v: '14', d: 'A spray is gone after this many days (0 = forever).' },
        { k: 'CanUses', v: '5', d: 'Sprays per can (0 = never runs out). The uses left show on the item.' },
        { k: 'CleanTime', v: '6 s', d: 'Seconds to scrub a spray off.' },
        { k: 'DrawDistance / MaxDrawn', v: '45 m / 24', d: 'What each player draws: the nearest sprays in front of them.' },
        { k: 'SharpDistance / MaxSharp', v: '12 m / 6', d: 'Close sprays use the sharp 512 px picture, the rest 128 px.' },
        { k: 'Weathering / WeatherFrom / WeatherMin', v: 'on / 0.6 / 0.35', d: 'After 60 % of its life a spray fades, down to 35 % on its last day.' },
        { k: 'NightShade / IndoorShade', v: '0.45 / 0.8', d: 'Sprays follow the light: brightness at midnight outdoors / inside interiors.' },
        { k: 'Winding / DoubleSided', v: "'ccw' / off", d: 'Only if sprays are invisible on your game build: Winding \'cw\' (DoubleSided only to test, it costs 2x).' },
        { k: 'Sound / SoundVolume / SoundRange', v: 'on / 0.7 / 25 m', d: 'The soft hiss of the can, the can being shaken and the sponge, made in the page (no sound files); others hear them by distance and side.' },
        { k: 'Haze / HazeSize', v: '0.3 / 1.8', d: 'A soft cloud in the paint\'s colour round the spray jet (0 = off, 1 = thick) and how far it spreads.' },
        { k: 'PoliceAlert / AlertChance / AlertCooldown', v: 'on / 35 % / 120 s', d: 'A spray may be reported; one alert per player per cooldown. Never on legal walls, for admins or police.' },
        { k: 'AlertBlipTime / AlertRadius / AlertTellSprayer', v: '90 s / 60 m / on', d: 'Our own alert: how long the area stays on the map, how big it is (not centred on the spray), and the sprayer hears about it.' },
        { k: 'PoliceJobs', v: "'police,sheriff'", d: 'Jobs that get our own alert (and cd / qs dispatch).' },
        { k: 'Turf / TurfSize / TurfMin', v: 'on / 150 m / 2', d: 'Crews hold squares of this size with at least this many of their designs.' },
        { k: 'TurfCover / TurfMap / TurfTell', v: 'on / on / on', d: 'Crossing out rival tags, the areas on the map, telling the crews when they win or lose one.' },
        { k: 'CleanPay / CleanPayAccount', v: "100 / 'cash'", d: 'Money per spray of someone else cleaned (0 = off), into cash or bank.' },
        { k: 'CleanPayMinAge / CleanPayHourMax / CleanPayJobs', v: "30 min / 10 / ''", d: 'No pay for sprays younger than this; paid cleanings per hour; only these jobs (empty = everyone).' },
        { k: 'Config.Police.Dispatch', v: "'auto'", d: "'auto' = ps-dispatch, cd_dispatch or qs-dispatch when started, else our own alert. Or 'own', 'ps-dispatch', 'cd_dispatch', 'qs-dispatch', 'none'." },
        { k: 'Config.Police.Code / PsJobs / QbOnDuty / Blip', v: "'10-31' ...", d: 'The call code, ps-dispatch job types, QBCore / Qbox: only police on duty, the map icon (72 = spray can).' },
        { k: 'Config.TurfColours', v: '12 colours', d: 'The colours crews can have on the map (GTA blip colour + the panel colour). Admins pick one per crew in /sprayadmin > Turf.' },
        { k: 'Config.LegalWalls / NoSprayZones', v: '{ }', d: 'Places from the file; admins add more in game (/sprayadmin > Zones).' },
        { k: 'Config.Limits', v: '700 KB, 1024 px ...', d: 'Config only: picture size, canvas, 16 layers, 6 pictures per design, 8 recent tags, 40 crew designs, layers on top, the 4 x 4 grid on uneven surfaces.' },
        { k: 'Config.Texture', v: '512 / 128 / 24 MB', d: 'Sharp and far picture sizes, the picture cache in the drawing page.' },
        { k: 'Config.Aim', v: 'Reach 3.5 m ...', d: 'Aiming: reach, what can be sprayed, how uneven a surface may be, facing, ceilings.' },
        { k: 'Config.Sync', v: 'Cell 128 m ...', d: 'A player only gets the sprays of the 3 x 3 cells around them; keep Cell bigger than DrawDistance.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    // troubleshooting: id -> { q, a: [[answer, next id]] } or { fix }
    help: {
        start: { q: 'What is wrong?', a: [
            ['Sprays are invisible (or only from one side)', 'invisible'],
            ['The studio stays empty / pictures do not load', 'web'],
            ['I cannot spray here', 'cant'],
            ['The can or the mist sits wrong in the hand', 'hand'],
            ['No police alert comes', 'police'],
            ['No turf shows on the map', 'turf'],
            ['Cleaning someone\'s spray pays nothing', 'pay'],
            ['I hear no spray sound', 'sound'],
            ['The Discord log posts nothing', 'discord'],
            ['Sprays are gone after a restart', 'gone'],
        ] },
        invisible: { fix: 'Some game builds draw the other side of the surface: /sprayadmin > Settings > Winding: cw. To test, switch DoubleSided on (it costs twice as much: switch it off again). Too far? Only sprays within DrawDistance (45 m) and the nearest MaxDrawn (24) are drawn: /sprayperf shows what is drawn.' },
        web: { fix: 'Pictures go through the server\'s own web port (the port players join on, usually 30120): http://<server>/rklspray/... It must be reachable from players\' PCs. Behind a proxy / domain: set Config.HttpBase. When the port is blocked a slow route through the game takes over by itself.' },
        cant: { q: 'What does the message say?', a: [
            ['No-spray zone / not here', 'zone'], ['You need a spray can', 'can'], ['Wait / too many sprays', 'limit'], ['Nothing happens when I aim', 'aim'],
        ] },
        zone: { fix: 'That place is a no-spray zone (Config.NoSprayZones or /sprayadmin > Zones). Admins can remove the zone or make it a legal wall instead.' },
        can: { fix: 'Players need a Spray Can (Config.Item.Name) in their inventory: add the items (see Install) and sell them in a shop. No items wanted: Config.Item.Required = false.' },
        limit: { fix: 'Cooldown (15 s between two sprays), MaxPerPlayer (15 sprays at once: remove old ones with /mysprays) or MaxTotal (3000 on the server). All in /sprayadmin > Settings.' },
        aim: { fix: 'Look straight at the surface (Config.Aim.MinFacing) within reach (3.5 m). Very uneven spots (deeper than MaxDepth) and ceilings (Config.Aim.Ceiling) are refused. Make the piece smaller with the mouse wheel.' },
        hand: { fix: 'Admins: /sprayhand moves the can, the sponge and the mist live; Save keeps it for everyone (Settings CanPos / CanRot / MistPos / SpongePos ...).' },
        police: { fix: 'Check /sprayadmin > Settings: PoliceAlert on, AlertChance (35 % per spray), AlertCooldown (one alert per player per 120 s). Never reported: legal walls, admins, police players. Our own alert goes to the PoliceJobs jobs (QBCore / Qbox: on duty). With ps / cd / qs dispatch (Config.Police.Dispatch auto) the call is made from the sprayer\'s game: see client/police.lua if your dispatch version wants other fields.' },
        turf: { q: 'What do you see?', a: [
            ['No areas on the map at all', 'turfnone'], ['My gang\'s sprays do not count', 'turfcrew'], ['The map shows a key (grovestreet), not the gang name', 'turflabel'], ['Police or other jobs count as crews', 'turfjobs'],
        ] },
        turfnone: { fix: 'Turf runs on CREW DESIGNS only (plain sprays never count): an admin saves a design with a crew, members spray it. A square needs TurfMin (2) of a crew\'s designs and more than any other crew. Check Turf and TurfMap are on. /sprayturf shows the counts where you stand.' },
        turfcrew: { fix: 'The sprayer must be in the design\'s crew, as your gang system has it. Type rklspray crews <id> in the server console: it lists the crews rklspray sees for that player. Empty? Your gang script is not read by itself: fill Gangs.Custom in server/gangs.lua or call exports.rklspray:SetPlayerCrew (see Your gang system). An admin who is not in the crew sprays for the design\'s first crew.' },
        turflabel: { fix: 'Your gang system gives no name for the gang: pass a label in add(name, label) / SetPlayerCrew, or set one with exports.rklspray:SetCrewLabel(\'grovestreet\', \'Grove Street Families\') (kept after restarts).' },
        turfjobs: { fix: 'Jobs count as crews (many ESX servers make gangs jobs), but only when a crew design is kept for that job. If your gangs are not jobs: Config.Gangs.Jobs = false.' },
        pay: { fix: 'Cleaning pays only for OTHER people\'s sprays, older than CleanPayMinAge (30 min), at most CleanPayHourMax (10) an hour, and only for CleanPayJobs if set. CleanPay 0 = off. Standalone has no money.' },
        sound: { fix: 'The sounds are made in the page (Web Audio), no files. Check Settings > Sound on, SoundVolume (0.7) and SoundRange (25 m for others). FiveM\'s own volume for the NUI / browser counts too.' },
        discord: { fix: '/sprayadmin > Discord log: paste the webhook link (channel settings > Integrations > Webhooks), tick what to post, Save, then Test. If Discord refuses the picture, a text post goes out instead.' },
        gone: { fix: 'Sprays are in the server\'s KVP store and the pictures in saved/pictures (Config.Storage.Folder). Keep the saved folder when you update the script. Old sprays also go by themselves after LifetimeDays (14; 0 = forever).' },
    },

    // ---------------------------------------------------------------------------------------------------------
    changelog: [
        ['1.4.0', 'The studio looks like a street wall: a brick wall to paint on, concrete panels, paint dripping from the top, graffiti lettering, masking-tape labels, hand-drawn buttons, sticker-style messages. 13 new street fonts (21 in all) and three new styles: Cholo, Handstyle, Brush.'],
        ['1.3.0', 'Crews come from your own gang system (server/gangs.lua, Config.Gangs): QBCore / Qbox gangs, ESX jobs (+ job2), rcore_gangs built in; any other with Gangs.Custom, the SCRIPTS list or exports.rklspray:SetPlayerCrew. Gang names wherever players read a crew (/sprayturf, map areas, messages, Discord, /sprayadmin). Pick the crew from the crews the server knows. New exports PlayerCrews, SetPlayerCrew, SetCrewLabel, CrewLabel, CrewKey, TurfBoard, TurfAt; event rklspray:crewSprayed; console rklspray crews <id>. A soft paint haze round the spray jet. A softer, real can sound with uneven shake knocks.'],
        ['1.2.0', 'Spray sounds (shake, hiss, sponge) made in the page, heard by players nearby by distance and side. Police alerts: a chance per spray, a cooldown, legal walls, ps-dispatch / cd_dispatch / qs-dispatch or our own alert (note, sound, an area on the map). Gang turf from crew designs: squares held by the crew with the most tags, map areas in crew colours, crossing out rival tags, /sprayturf, /sprayadmin > Turf, exports and events. Pay for cleaning other people\'s sprays, with rules against abuse.'],
        ['1.1.0', '8 graffiti fonts and one-click text styles (Clean, Tag, Bubble, Wild, Stencil, Drippy, Spray, Marker) + Shuffle: bounce, fat letters, drips per letter, overspray colour, stencil cuts. 24 built-in stickers. Crew designs (job / gang). Discord log with the picture. Weathering.'],
        ['1.0.0', 'First release: the spray studio, sprays on walls, roads and poles that everyone sees and that stay after restarts, own can and sponge props, cleaning, /mysprays, /sprayadmin.'],
    ],
};
