/* RKL Car Spray guide - the words and tables (plain data, no game code) */
window.CG = {
    version: '1.4.2',
    tebex: '',              // the Tebex page of the script: the download buttons use it when it is filled in

    // ---------------------------------------------------------------------------------------------------------
    roles: { everyone: 'Everyone', admin: 'Admins', console: 'Server console' },
    commands: [
        { cmd: '/carspray', who: ['admin'], what: 'Open the sticker studio without a roll (to test, or for events).' },
        { cmd: '/carspray', who: ['everyone'], what: 'Only when the items are off (Config.Item.Required = false): opens the studio for everyone. With items, players use the Sticker Roll from the inventory.' },
        { cmd: 'Use a Sticker Roll', who: ['everyone'], what: 'From the inventory: the studio opens. Make the sticker, press STICK IT and aim at a car. A roll holds a few stickers (Settings > StickerUses, 3), shown on the item.' },
        { cmd: '/carscrape', who: ['everyone'], what: 'Scrape off the sticker you look at. Your own and the ones on your car: by hand. Others: with the Sticker Scraper item (see Whose car).' },
        { cmd: 'Use a Sticker Scraper', who: ['everyone'], what: 'From the inventory: the same as /carscrape, with the scraper in your hand. It is kept, not used up.' },
        { cmd: '/mystickers', who: ['everyone'], what: 'The stickers you put on cars: car, plate, how far the car is, a waypoint to it, remove one.' },
        { cmd: '/carstickers', who: ['everyone'], what: 'The stickers on the car next to you and who put them on. The car\'s owner (and admins) can remove them here.' },
        { cmd: '/carsprayperf', who: ['everyone'], what: '5 seconds: how many stickers are drawn near you and how long it takes (F8).' },
        { cmd: '/carsprayadmin', who: ['admin'], what: 'The admin panel: Settings, Stickers (cars near me / newest / by plate: go to the car, remove one, remove every sticker of a car or of a player, save as a crew design), Crew designs, Discord log.' },
        { cmd: '/carsprayhand', who: ['admin'], what: 'Move the squeegee, the spray can, the mist and the scraper in the hand, live; saved for everyone.' },
        { cmd: 'rklcarspray', who: ['console'], what: 'Server console: stickers, cars, players, framework, the pictures folder, where car owners and crews come from.' },
        { cmd: 'rklcarspray owner <plate>', who: ['console'], what: 'Who rklcarspray thinks owns that plate: check that your garage is connected.' },
        { cmd: 'rklcarspray crews <id>', who: ['console'], what: 'The crews rklcarspray sees for a player: check that your gang system is connected.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    // the studio (car_studio.webp, 1600 x 900): x / y in % of the picture
    spots: [
        { x: 11.4, y: 44, t: 'Tools', d: 'Airbrush (B), Big brush (F), Pen (M), Splatter (S), Line (L), Fill (G), Eraser (E), Pick a colour (I), Move (V); then Text (T) and Picture.' },
        { x: 26, y: 15, t: 'Size and flow', d: 'Size and Flow (how much paint) of the brush. Vinyl never drips, so there is no drips switch here.' },
        { x: 52, y: 15, t: 'Colours', d: '16 colours (Config.Palette) and any colour you like (the big square).' },
        { x: 67, y: 15, t: 'Undo, redo, clear', d: 'Ctrl+Z, Ctrl+Y, or clear everything.' },
        { x: 38, y: 9, t: 'Shape', d: 'The shape of the sticker: square, 4:3, 3:4, 2:1, 1:2, 3:1 (long ones for a side stripe or the windscreen banner), and Car side (4:1): a livery over a whole side of the car.' },
        { x: 65, y: 9, t: 'Preview on car paint', d: 'Try the sticker on black, white, red or blue car paint or carbon (or a clear background). Only a preview: the real car is the one you aim at.' },
        { x: 43, y: 52, t: 'The canvas', d: 'Draw here. A text or picture layer shows a dashed frame: drag it, turn it and size it with the Move tool. What you leave empty stays see-through on the car.' },
        { x: 81.5, y: 21, t: 'Preview on a car', d: 'Your sticker on the side of a sports car at its real size (the size from On the car) in the paint picked at Preview on. Click the car to move the sticker. Only a preview: the real spot is where you aim.' },
        { x: 81.5, y: 41, t: 'Layers', d: 'Up to 16 layers: paint, text and pictures. Add, copy, up, down, delete, hide.' },
        { x: 84, y: 71, t: 'Text + car looks', d: 'The words, one of 32 fonts (6 racing fonts: Racing Sans One, Russo One, Orbitron, Audiowide, Teko, Bebas Neue; 18 car-culture fonts: JDM script, lowrider blackletter, hot-rod western, stencil, pinstripe ...) and one-click looks (Clean, Racing, Sport, Tech, Rally, JDM, Lowrider, Hot rod, Drift, Stencil, Pinstripe, Neon, Shuffle), then bounce, fat letters, glow, outline, a 3D block, fade to a second colour and shine.' },
        { x: 67.5, y: 91, t: 'On the car', d: 'How big the sticker is on the car (the long side, 0.1 - 1.5 m by default). The mouse wheel changes it while you aim too.' },
        { x: 85.5, y: 91, t: 'STICK IT', d: 'Closes the studio and starts aiming: the sticker shows on the car where it lands. Left click puts it on, right click cancels. It says SPRAY IT when the server uses the spray style. Admins also get Save as design next to it.' },
    ],

    // the two ways a sticker goes on (admin setting Style)
    styles: [
        { id: 'sticker', t: 'Sticker (default)', pic: 'car_prop_squeegee', d: 'Vinyl pressed on with a squeegee: the backing paper peels off, then the squeegee smooths it on with slow strokes. Quiet, clean, like a real wrap shop.' },
        { id: 'spray', t: 'Spray', pic: 'car_prop_can', d: 'Sprayed on with a can, like RKL Spray Paint: the can is shaken, the hiss, and a mist in the colour of the design with a soft haze round it (Haze, HazeSize).' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    aimKeys: [
        ['Look at a car', 'The sticker shows where it lands, laid over the body like real vinyl: doors, hood, roof, windows, bumpers. The line under it says Ready, the car and the size, or what to do: aim at a car, the car must stand still, shut the doors, the body bends too much there, part of it hangs off the car, the car is full.'],
        ['Mouse wheel', 'Size (the long side in metres).'],
        ['Shift + wheel, or Q / E', 'Turn the sticker.'],
        ['Left click / Enter', 'Put it on: the squeegee (or the can in the spray style), with its sound. Takes StickTime + StickPerM2 per m².'],
        ['Right click / Backspace / Esc', 'Cancel: nothing goes on and the roll is not used. Walking off or the car driving off while you stick cancels too.'],
        ['A livery (Car side)', 'Look at the side of the car: it covers the whole side, cut round the wheel arches and at the door seams (the doors still open with their piece). The other side gets a mirrored copy, so the words read the right way. Mouse wheel = length (up to WrapMaxSize, 6 m). It always goes under the stickers.'],
        ['Curves and doors', 'The sticker follows the curves of the car (up to 10 x 10 pieces: fenders, bumpers, the bulge of the hood) instead of lying flat. On a door, the hood or the trunk it moves with that part when it opens; over a door gap it is cut at the seam. Shut the doors, hood and trunk before you aim. Stickers over stickers stack in the order they went on.'],
    ],

    // ---------------------------------------------------------------------------------------------------------
    // the admin panel tour: [tab, title, picture, text]
    admin: [
        ['set', 'Settings', 'car_admin_set', 'Every number of the script, in groups: rules (stickers on, own pictures, owners removing, sticker or spray style, stickers per car / per player / on the server, sizes, time to put on, cooldown, lifetime, stickers per roll, scraping time), cars (owner only, cars nobody owns and their hours, wrap-shop and scraper jobs), sound and drawing. Saved on the server, no restart. Double click a value to reset it.'],
        ['list', 'Stickers', 'car_admin_list', 'Cars near me (a radius), the newest, or by plate (part of a plate is enough). Per sticker: go to the car (dimmed when the car is not out), save as a crew design, remove it, remove every sticker of that car, remove every sticker of that player.'],
        ['designs', 'Crew designs', 'car_admin_designs', 'The saved crew designs: rename, change the crew (pick a gang or job the server knows, several with commas, empty = everyone) or remove. Stickers already on cars stay.'],
        ['discord', 'Discord log', 'car_admin_discord', 'Paste a Discord webhook link and pick what is posted: new stickers (with the picture, the player, the car and its plate), stickers scraped off by others and admin removals. Save, then Test. The link stays on the server.'],
    ],

    // ---------------------------------------------------------------------------------------------------------
    config: [
        { k: 'Config.Locale', v: "'en'", d: "'en' English or 'tl' Tagalog (locales/)." },
        { k: 'Config.Framework', v: "'auto'", d: 'Qbox, then QBCore, then ESX, else standalone. Used for admins, the character id and name, the items, jobs and car owners.' },
        { k: 'Config.Ace / AdminGroups', v: "'rklcarspray.admin'", d: 'Admins: the framework admin groups (ESX owner / admin / superadmin, QBCore + Qbox god / admin) and anyone with this ACE.' },
        { k: 'Config.HttpBase', v: "''", d: 'Leave empty. Only behind a proxy / domain: the address of the server\'s web port, e.g. https://my.host/rklcarspray' },
        { k: 'Config.Commands', v: 'carspray, carscrape ...', d: 'The command names: Studio, Scrape, Mine, Car, Admin, Hand, Perf.' },
        { k: 'Config.Item.Required', v: 'true', d: 'false = no items at all: /carspray opens the studio for everyone, rolls never run out, anyone can scrape.' },
        { k: 'Config.Item.Name / Scraper', v: "'car_sticker' / 'sticker_scraper'", d: 'The item names. Scraper \'\' = no item needed to scrape.' },
        { k: 'Config.Vehicles.Owners / Cache', v: "'auto' / 60 s", d: "'auto' = the framework's garage table through oxmysql (ESX owned_vehicles, QBCore / Qbox player_vehicles); 'none' = every car is open. Another garage: Vehicles.Custom in server/vehicles.lua." },
        { k: 'Config.Storage.Folder', v: "'saved'", d: 'Where the pictures are kept: saved = <resource>/saved/pictures, or a full path. Every sticker and setting is in the server\'s own KVP store (no database).' },
        { k: 'Config.Gangs', v: 'Framework / Jobs / Scripts: on', d: 'Where crews come from: QBCore / Qbox gangs and ESX job2, the job, gang scripts in server/gangs.lua (rcore_gangs built in).' },
        { k: 'Enabled / Uploads / OwnerRemove', v: 'on / on / on', d: 'Settings (in game): stickers, own pictures (file / link / Ctrl+V), players removing their own stickers and owners the ones on their car.' },
        { k: 'Style', v: "'sticker'", d: "'sticker' = vinyl + squeegee, 'spray' = spray can + mist." },
        { k: 'MaxPerVehicle / MaxPerPlayer / MaxTotal', v: '8 / 30 / 5000', d: 'Stickers on one car / one character can have on cars (admins: no limit) / on the whole server.' },
        { k: 'MinSize / MaxSize', v: '0.1 / 1.5 m', d: 'The long side of a sticker.' },
        { k: 'Wraps / WrapMaxSize', v: 'on / 6 m', d: 'Liveries (a whole side of a car, the studio\'s Liveries) and how long one may be. Off: players can not put liveries on (admins still can).' },
        { k: 'StickTime / StickPerM2', v: '3 s / 2 s', d: 'Seconds to put on a 1 m sticker, plus seconds per square metre.' },
        { k: 'Cooldown', v: '10 s', d: 'Between two stickers of one player.' },
        { k: 'LifetimeDays', v: '0', d: 'Every sticker is gone after this many days (0 = it stays until removed).' },
        { k: 'StickerUses', v: '3', d: 'Stickers per roll (0 = never runs out). The stickers left show on the item.' },
        { k: 'ScrapeTime', v: '5 s', d: 'Seconds to scrape a sticker off.' },
        { k: 'OwnerOnly', v: 'on', d: 'A car someone owns only gets stickers from its owner (and StickJobs, admins).' },
        { k: 'Unowned / UnownedHours', v: 'on / 24 h', d: 'Cars nobody owns (locals, rentals) may get stickers; those come off by themselves after this many hours (0 = they stay).' },
        { k: 'StickJobs / ScrapeJobs', v: "'mechanic' / 'mechanic,police'", d: 'Jobs that put stickers on anyone\'s car (a wrap shop) / scrape stickers off anyone\'s car (with the scraper).' },
        { k: 'DrawDistance / MaxDrawn', v: '40 m / 24', d: 'What each player draws: the nearest stickers.' },
        { k: 'SharpDistance / MaxSharp', v: '10 m / 6', d: 'Close stickers use the sharp 512 px picture, the rest 128 px.' },
        { k: 'NightShade', v: '0.5', d: 'Stickers follow the light: brightness at midnight.' },
        { k: 'Lead', v: '1.0', d: 'Moving cars: the sticker is drawn where the car will be this frame (its speed and its turn), so it does not shake or trail behind the car (0 = off).' },
        { k: 'DepthBias', v: '0.03 m', d: 'Always on the paint: stickers are drawn this much towards the camera (they stay on the same spot of the screen) so the paint never covers bits of them on round parts. Raise it if bits still hide on one car model, lower it if stickers show over a door handle (0 = off).' },
        { k: 'Winding / DoubleSided', v: "'ccw' / off", d: 'Only if stickers are invisible on your game build: Winding \'cw\' (DoubleSided only to test, it costs 2x).' },
        { k: 'Haze / HazeSize', v: '0.3 / 1.8', d: 'Spray style: a soft cloud in the paint\'s colour round the spray jet.' },
        { k: 'Sound / SoundVolume / SoundRange', v: 'on / 0.7 / 20 m', d: 'The peel, the squeegee, the scraper (or the can and its hiss), made in the page; others hear them by distance and side.' },
        { k: 'Config.Limits', v: '700 KB, 1024 px ...', d: 'Config only: picture size, canvas, 16 layers, 6 pictures per design, 8 recent stickers, 40 crew designs, 5 stickers on top of each other, up to 10 x 10 pieces on curved panels (Grid), up to 48 x 16 pieces for a livery (WrapGrid, WrapRows).' },
        { k: 'Config.Texture', v: '512 / 128 / 24 MB', d: 'Sharp and far picture sizes, the picture cache in the drawing page. Liveries: Wrap 1024 x 256 close up, WrapFar 512 x 128, at most WrapMax (10) drawn and WrapSharp (2) sharp.' },
        { k: 'Config.Aim', v: 'Reach 3 m ...', d: 'Aiming: reach, how far a sticker may bend (MaxDepth), the size of the pieces it is laid with (Cell 7 cm), stickers moving with doors / hood / trunk (Parts), facing, the car must stand still (MaxSpeed 0.5 m/s). Liveries: WrapCell (14 cm pieces), WrapDepth (0.9 m), ArchGap (7 cm round the tyres), WrapOffset.' },
        { k: 'Config.Sync', v: 'Scan 600 ms ...', d: 'How often the cars near you are looked at, cars per message, cars remembered after they drive off.' },
    ],

    // ---------------------------------------------------------------------------------------------------------
    // troubleshooting: id -> { q, a: [[answer, next id]] } or { fix }
    help: {
        start: { q: 'What is wrong?', a: [
            ['Stickers are invisible (or only from one side)', 'invisible'],
            ['The studio stays empty / pictures do not load', 'web'],
            ['I can not put a sticker on this car', 'cant'],
            ['I can not scrape a sticker off', 'scrape'],
            ['The sticker is gone from my car', 'gone'],
            ['The sticker shakes or trails behind a moving car', 'lead'],
            ['The squeegee or the scraper sits wrong in the hand', 'hand'],
            ['A crew design does not show for the gang', 'crew'],
            ['I hear no sound', 'sound'],
            ['The Discord log posts nothing', 'discord'],
        ] },
        invisible: { fix: 'Some game builds draw the other side of a surface: /carsprayadmin > Settings > Winding: cw. To test, switch DoubleSided on (it costs twice as much: switch it off again). Too far? Only stickers within DrawDistance (40 m) and the nearest MaxDrawn (24) are drawn: /carsprayperf shows what is drawn.' },
        web: { fix: 'Pictures go through the server\'s own web port (the port players join on, usually 30120): http://<server>/rklcarspray/... It must be reachable from players\' PCs. Behind a proxy / domain: set Config.HttpBase. When the port is blocked a slow route through the game takes over by itself.' },
        cant: { q: 'What does the message say?', a: [
            ['This is not your car', 'notyours'], ['Only cars someone owns', 'onlyowned'], ['You need a sticker roll', 'roll'], ['The car must stand still / aim at a car', 'aim'], ['No room for more stickers / wait', 'limit'], ['Not shared with other players', 'local'], ['Look at the side of the car / liveries are off', 'livery'],
        ] },
        notyours: { fix: 'OwnerOnly is on: a car someone owns only gets stickers from its owner, from players with a StickJobs job (mechanic) and from admins. Want a wrap shop? Give its workers that job, or add the job to StickJobs in /carsprayadmin > Settings. Check who the server thinks owns the car: rklcarspray owner <plate> in the console.' },
        onlyowned: { fix: 'Unowned is off: cars nobody owns (locals, rentals, stolen cars) can not get stickers. Turn Unowned on in /carsprayadmin > Settings (those stickers come off after UnownedHours).' },
        roll: { fix: 'Players need a Sticker Roll (Config.Item.Name) in their inventory: add the items (see Install) and sell them in a shop. A roll holds StickerUses (3) stickers. No items wanted: Config.Item.Required = false.' },
        aim: { fix: 'Stand next to the car (reach 3 m) and look at the face of a panel. The car must stand still. Doors, the hood and the trunk must be shut while you aim. A sticker that would wrap round a sharp corner, hang off the car or bend deeper than Config.Aim.MaxDepth is refused: make it smaller with the mouse wheel or move it.' },
        limit: { fix: 'MaxPerVehicle (8 on one car), MaxPerPlayer (30 at once: remove old ones with /mystickers), MaxTotal (5000 on the server) or the Cooldown (10 s). All in /carsprayadmin > Settings.' },
        livery: { fix: 'A livery covers a whole side: aim at the side of the car, not the front, back or roof. "Liveries are turned off": Settings > Wraps is off for players (admins can still put them on). The wheel arches come from the car model\'s wheel bones; a model without them gets the livery uncut. Too long for a small car? Mouse wheel = length.' },
        local: { fix: 'The car only exists for you (a local car the server can not see), or it has no plate the server can read. Stickers need a car every player sees: a spawned or owned car.' },
        scrape: { fix: 'Your own stickers and the ones on your own car come off by hand (OwnerRemove on). Anything else needs the Sticker Scraper item; on a car someone else owns you also need a ScrapeJobs job (mechanic, police). Admins scrape anything. Or remove them from /mystickers or /carstickers.' },
        gone: { fix: 'A sticker is kept on the plate + model of the car. A new plate (a plate changer or fake plate) hides it until the old plate is back: plate scripts should call exports.rklcarspray:PlateChanged. Stickers on cars nobody owns go after UnownedHours (24); every sticker goes after LifetimeDays if it is set. Keep the saved folder when you update.' },
        lead: { fix: 'Update to 1.4.2 or newer: the sticker is drawn where the car will be, moved with its speed and turned with its turn. Lead in /carsprayadmin > Settings sets how far ahead (1.0 = right, 0 = off); watch a car in a bend.' },
        hand: { fix: 'Admins: /carsprayhand moves the squeegee, the can, the mist and the scraper live; Save keeps it for everyone (Settings SqueegeePos / ScraperPos / CanPos ...).' },
        crew: { fix: 'The player must be in the design\'s crew: a gang or job from your gang system (Config.Gangs). Check with rklcarspray crews <id> in the console. A gang script we do not read by itself: fill Gangs.Custom in server/gangs.lua or call exports.rklcarspray:SetPlayerCrew. Extra members: add_ace identifier.license:xxxx rklcarspray.crew.<crew> allow.' },
        sound: { fix: 'The sounds are made in the page (Web Audio), no files. Check Settings > Sound on, SoundVolume (0.7) and SoundRange (20 m for others). FiveM\'s own volume for the NUI / browser counts too.' },
        discord: { fix: '/carsprayadmin > Discord log: paste the webhook link (channel settings > Integrations > Webhooks), tick what to post, Save, then Test. If Discord refuses the picture, a text post goes out instead.' },
    },

    // ---------------------------------------------------------------------------------------------------------
    changelog: [
        ['1.4.2', 'Fix: stickers and liveries shook on a moving car and when the view changed. A sticker is drawn where the car will be this frame: moved with its speed at every speed (before only above 2 m/s, so it jumped about 3 cm when a car went past that) and now also turned with the turn the car itself makes in bends and over bumps. The camera used by DepthBias is moved ahead the same way. A sticker right at SharpDistance no longer flips between the sharp and the small picture.'],
        ['1.4.1', 'Stickers sit on the paint of every part (hood, fenders, bumpers, doors, roof, trunk): each point is drawn a few cm towards the camera on the same line, so it stays on the same spot of the screen but the paint can no longer cover bits of it (new setting DepthBias, 3 cm). Fix: a strip of a sticker could go missing (often near the bottom of a door): the rays that lay a sticker hit the collision shape of the car, and in a gap of it that row hid behind the paint. Narrow dips are now laid straight across, for stickers and liveries; stickers already on cars are fixed without putting them on again. A door left a little ajar no longer cuts its sticker at the seam.'],
        ['1.4.0', 'Liveries: a whole side of the car like a race car (the Car side shape, 4:1). 10 ready designs (Predator, Inferno, Shatter, Venom, Velocity, Storm, Swoosh, Pixel camo, Retro stripes, Tribal) in 8 colour kits, with your race number, team name and a mascot (wolf, panther, eagle, bull); every part stays a layer you can change. On the car it is cut round the wheel arches and at the door seams, and the other side gets a mirrored copy with readable words. New settings Wraps and WrapMaxSize.'],
        ['1.3.0', 'Stickers are laid over the body like real vinyl: they follow the curves of the car (up to 10 x 10 pieces) instead of lying flat. Stickers on doors, the hood and the trunk move with them when they open; a sticker over a door gap is cut at the seam, and a door that breaks off takes its piece with it. Shut the doors, hood and trunk while you aim.'],
        ['1.2.0', '6 racing fonts (Racing Sans One, Russo One, Orbitron, Audiowide, Teko, Bebas Neue; 32 fonts in all) and three new car looks: Sport (team livery), Tech (glowing tuner lettering), Rally (race numbers). Racing now uses Racing Sans One.'],
        ['1.1.0', 'The studio looks like a wrap shop (carbon panels, chequered-flag strips, a vinyl cutting mat, licence plates in the lists). Preview on a car: the sticker on a sports car at its real size in the chosen paint; click the car to move it. 18 new car lettering fonts and car looks (Racing, JDM, Lowrider, Hot rod, Drift, Stencil, Pinstripe, Neon). Vinyl tool names (Airbrush, Big brush, Pen); vinyl never drips.'],
        ['1.0.0', 'First release: the sticker studio (the RKL Spray Paint studio made for cars: car paint previews, graffiti fonts and styles, 24 shapes, crew designs), stickers that bend with the body and drive with the car, kept on plate + model through garages and restarts, owners from your garage, wrap-shop and scraper jobs, sticker or spray style, own squeegee / can / scraper props, /mystickers, /carstickers, /carsprayadmin, Discord log, sounds.'],
    ],
};
