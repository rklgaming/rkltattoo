<div align="center">

# RKL Tattoo Studio

**Real tattoo artists for your FiveM server.** Artists **draw tattoos by hand**, put **uploaded pictures** on any body part or
pick from **1,187 of the game's own tattoos**; the customer sits or lies in the chair and watches the tattoo appear, pays,
and **every player sees it**. Artists, grades, salaries, studios, rules and furniture are all run **in game**, no coding needed.

### [Open the step-by-step guide (with pictures and demos)](https://rklgaming.github.io/rkltattoo/)

[Install](https://rklgaming.github.io/rkltattoo/#install) ·
[Commands](https://rklgaming.github.io/rkltattoo/#commands) ·
[A tattoo session](https://rklgaming.github.io/rkltattoo/#session) ·
[Game tattoos](https://rklgaming.github.io/rkltattoo/#game) ·
[Studios & rules](https://rklgaming.github.io/rkltattoo/#studios) ·
[Outside station](https://rklgaming.github.io/rkltattoo/#station) ·
[Problems & fixes](https://rklgaming.github.io/rkltattoo/#help)

<img src="docs/img/studio.webp" alt="The drawing studio: the customer, the canvas, layers and the picture library" width="900">

</div>

---

## What you get

| | |
|---|---|
| **Draw in game** | Brushes (liner, bold, shader, dotwork), text with curved banners, layers, 15 tattoo inks, mirror, undo. Each body part is one canvas that goes all the way round. |
| **Upload pictures** | File, drag & drop, Ctrl+V or a link. Looks: ink, black & grey, line art, stencil, no background. Size, width and height, turn, mirror. |
| **A studio library** | Artists share pictures with the whole studio; a picture can be limited to some body parts (e.g. arms only). |
| **A real scene** | The customer sits in the tattoo chair or lies on the tattoo bed (face down for back tattoos). The artist works where the tattoo goes, machine in hand: in front for the chest, behind for the back, at the arm, kneeling at a leg. Everybody around sees it. |
| **Game tattoos** | 1,187 of the game's own tattoos, tabs by body part and area (chest, back, forearm ...), a price on every one, tried on with the mouse. A self-service shop when no artist is on duty. |
| **Every studio its own shop** | Its own artists (`/settattoo [id] [grade] [studio]`), money, sales and library, and its own rules: drawing, own pictures, game tattoos and collections, body parts, prices. |
| **Machine & ink** | Custom work needs a tattoo machine and ink, bought in the studio's Tattoo Supply (an ox_inventory shop the script makes). |
| **Artists without touching your jobs** | `/settattoo [id] [grade]` makes someone an artist and they keep their normal job. Duty, 5 grades, salaries, studio money, sales history. |
| **Tattoo yourself** | Only where you can see yourself (arms, leg fronts) while an artist is on duty; anywhere when nobody is. |
| **Design the shop** | Place chairs, beds, tool carts, stools, lamps, signs and flash walls with a mouse gizmo, like a 3D editor. |
| **Tattoo anywhere** | An outside station placed piece by piece: up to 3 chairs, 2 beds, 2 carts, 2 lamps. Each piece shows for everybody the moment it is placed. |
| **Sit & lie down** | ox_target, qb-target or the E key. The chair and bed of the game's own 6 tattoo shops work out of the box. |
| **Sharp tattoos** | Admins choose the sharpness: Standard 512, Sharp 1024, Very sharp 2048. |
| **Any framework** | ESX, QBCore, Qbox or standalone, found by itself. Needs oxmysql. |
| **Kind to your server** | Pictures travel over the server's web port, not the game network, so nobody gets kicked for big pictures. They are saved as files; the database only keeps their names. |

<p align="center">
  <img src="docs/img/station.webp" alt="Placing an outside station with the mouse gizmo" width="440">
  <img src="docs/img/boss.webp" alt="Studio management" width="440"><br>
  <sub>Left: placing an outside station piece by piece. Right: studio management (staff, grades & salary, funds, sales).</sub>
</p>

<p align="center">
  <img src="docs/img/prop_chair.webp" alt="Tattoo chair" height="150">
  <img src="docs/img/prop_bed.webp" alt="Tattoo bed" height="150">
  <img src="docs/img/prop_cart.webp" alt="Tool cart" height="150">
  <img src="docs/img/prop_lamp.webp" alt="Work lamp" height="150">
  <img src="docs/img/prop_flash.webp" alt="Flash wall" height="150">
  <img src="docs/img/prop_kit.webp" alt="Tattoo kit" height="150"><br>
  <sub>The script's own 3D models: chair, bed, tool cart, lamp, flash wall, kit (plus stool, street sign and the tattoo machine).</sub>
</p>

## Install in short

1. Download **rkltattoo** from the RKL Scripts store on Tebex. (This repository is the guide only, it does not hold the script.)
2. Put the `rkltattoo` folder in your resources and add `ensure rkltattoo` to `server.cfg`, after `oxmysql` and your framework.
3. **Restart the whole server** and join. The database tables and the grades are made by themselves.
4. Add the tattoo machine and ink to your inventory: `install/ox_inventory_items.lua` + `install/images` (ESX / QBCore files included too).
5. Make yourself the studio owner: `/settattoo [your id] 4` (server console: without the `/`).
6. Add your studio where you stand: `/tattooadmin` > Studios. Done.

Updating: keep the `rkltattoo/saved` folder (the tattoo pictures).

The [guide](https://rklgaming.github.io/rkltattoo/#install) has the same steps as a checklist.

## Commands

| Command | Who | What |
|---|---|---|
| `/tattoo` | everyone | the studio menu: duty, new session, tattoo yourself, design the shop, outside station, management, admin |
| `/selftattoo` | everyone | tattoo yourself |
| `/tattoostation` | artists | place an outside station piece by piece; again = add more; `bed` = start with a bed; `pack` = pack it up |
| `/tattoodebug` | everyone | shows which of your tattoos are worn |
| `/tattoorefresh` | everyone | loads the tattoo pictures again and dresses your character again |
| `/tattoocancel` | everyone | stop the session you are in |
| `/settattoo [id] [grade \| fire] [studio]` | admins, console | make someone an artist (in a studio), change the grade, fire |
| `/tattooadmin` | admins | settings, studios + rules, game tattoos, players, artists, calibration |
| `E` in a studio | everyone | artists: the studio menu; others: the game tattoo shop (no artist on duty) or call the artists |

## Requirements

- FiveM server (OneSync), **oxmysql**
- ESX, QBCore or Qbox (optional: standalone works too)
- Optional: ox_target or qb-target (otherwise the E key is used)
- ox_inventory recommended (the Tattoo Supply is an ox shop); ESX / QBCore inventories work with buy buttons

## Help

Something not working? The guide's [Problems & fixes](https://rklgaming.github.io/rkltattoo/#help) asks a few questions and tells you what to do.
In game, `/tattoodebug` shows on screen which tattoos are worn.
