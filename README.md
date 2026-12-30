# 3D Printer Card

[![Release](https://img.shields.io/github/v/release/airox2001/printer-3d-card)](https://github.com/airox2001/printer-3d-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/printer-3d-card)](LICENSE)

An animated Home Assistant card for any **3D printer**, in **four styles**: futuristic, industrial, sport and retro.
It works with every integration that exposes a status sensor: **Elegoo, Bambu Lab, OctoPrint, Moonraker / Klipper, PrusaLink** and more.

![3D Printer Card in its four styles (demo data)](images/styles.png)

*Italiano più sotto*

## What it shows

- An **animated printer**: the print head moves and the object grows layer by layer while it prints
- The **state**: off, not connected, ready, preparing (heating, homing, levelling...), printing, paused, done, cancelled, error
- **Progress in %** with a progress bar, **time left** and the **end time**
- **Nozzle, bed and chamber temperatures** with their targets, and a "hot" badge while the printer is still hot
- **Current layer / total layers**
- **Light**, **pause / resume** and **cancel** buttons (cancel asks to tap twice)
- An optional **smart plug** button, with **today's kWh** and the **cost**
- Tap the printer or the name to open the usual Home Assistant details

## Styles

| `style` | Look |
|---|---|
| `futuristic` | Cyan neon, a fine grid and glowing numbers |
| `industrial` | Riveted metal, brass buttons, yellow and black stripes |
| `sport` | Carbon fibre, red racing stripes, slanted buttons |
| `retro` | Cream enamel, round buttons, a little rocket in the window |

## Installation

The card is not in the default Marketplace / HACS catalog yet, so add it from its link:

**Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace → **Add from link**, paste `https://github.com/airox2001/printer-3d-card` (type: Dashboard), then install *3D Printer Card*.

**HACS (2026.10 and older):** HACS → ⋮ → **Custom repositories** → `https://github.com/airox2001/printer-3d-card`, category **Dashboard**, then install *3D Printer Card*.

**Manual:** copy `printer-3d-card.js` to `/config/www/` and add the resource `/local/printer-3d-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. In a dashboard: Add card → Manual, then paste.

Try it first without any printer, with demo data:

```yaml
type: custom:printer-3d-card
demo: true
style: futuristic
lang: en
```

With a real printer, the status sensor is enough: the card finds the other sensors by itself (see below).

```yaml
type: custom:printer-3d-card
entity: sensor.my_printer_print_status
name: My printer
style: industrial
lang: en
```

### Options

| Option | Default | Meaning |
|---|---|---|
| `entity` | required (unless `demo`) | The printer status sensor |
| `demo` | `false` | Show animated demo data, no printer needed |
| `name` | the entity's name | Name shown on the card |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en` |
| `auto` | `true` | Set to `false` to switch off the automatic search of the other sensors |
| `progress` | auto | Progress sensor (%). If missing it is computed from the layers |
| `nozzle`, `nozzle_target` | auto | Nozzle temperature and its target |
| `bed`, `bed_target` | auto | Bed temperature and its target |
| `chamber` | auto | Chamber temperature (shown when there are no layers) |
| `remaining` | auto | Time left (duration or end time sensor) |
| `elapsed` | auto | Time since the print started |
| `layer`, `total_layers` | auto | Current layer and total layers |
| `error` | auto | Sensor with the error reason |
| `light` | auto | Chamber light (`light` or `switch`) |
| `pause`, `resume`, `stop` | auto | `button` entities of the printer |
| `switch` | none | Smart plug of the printer (when it is off, the card shows the printer off) |
| `power` | none | Power sensor of the plug (W, kW or MW) |
| `energy` | none | Energy sensor of the plug (Wh, kWh or MWh): the card shows today's kWh |
| `price` | none | Price per kWh: a number or a sensor / `input_number`, to show the cost |
| `hot_above` | `50` | Temperature above which the "hot" badge is shown |

"auto" means the card looks for entities with the same prefix as the status sensor, as most integrations name them
(for example `sensor.my_printer_nozzle_temperature`). Any key you set yourself wins.

### Full example

```yaml
type: custom:printer-3d-card
entity: sensor.my_printer_print_status
name: My printer
style: sport
lang: en
nozzle: sensor.my_printer_nozzle_temperature
nozzle_target: number.my_printer_target_nozzle_temp
bed: sensor.my_printer_bed_temperature
bed_target: number.my_printer_target_bed_temp
layer: sensor.my_printer_current_layer
total_layers: sensor.my_printer_total_layers
light: light.my_printer_chamber_light
pause: button.my_printer_pause_print
resume: button.my_printer_resume_print
stop: button.my_printer_stop_print
switch: switch.my_printer_plug
power: sensor.my_printer_plug_power
energy: sensor.my_printer_plug_energy
price: input_number.energy_price
hot_above: 45
```

### card-mod

The card supports [card-mod](https://github.com/thomasloven/lovelace-card-mod):

```yaml
type: custom:printer-3d-card
demo: true
card_mod:
  style: |
    ha-card {
      border-radius: 8px;
    }
```

## Good to know

- Nothing to configure for most Elegoo, Bambu Lab, OctoPrint, Moonraker and PrusaLink setups beyond `entity`; if some value is missing, set its key by hand.
- The buttons call the entities you give (or find); a button without an entity is not shown. Every button needs a second tap within 3 seconds (*Tap again to confirm*): the second tap sends the command chosen at the first one, and if that entity changes state in between the confirmation is cancelled.
- With `switch` set, a plug that is off turns the card to "off"; the plug button switches it on again.
- The fonts (Orbitron, Rajdhani, Righteous) are embedded in the file: no request to Google Fonts or any other server (see *Fonts*).
- The card has no dependencies and does not send data anywhere.
- If the status sensor (`entity`) does not exist in Home Assistant (a typo, a renamed entity), the card says **Entity not found: <id>** (*Entità non trovata* in Italian) and recovers by itself when the entity appears.

---

## Italiano

Scheda animata per Home Assistant per qualsiasi **stampante 3D**, in **quattro stili**: futuristico, industriale, sport e retro.
Funziona con ogni integrazione che ha un sensore di stato: **Elegoo, Bambu Lab, OctoPrint, Moonraker / Klipper, PrusaLink** e altre.

**Cosa mostra:** stampante animata, stato, avanzamento in %, tempo rimanente e ora di fine, temperature di ugello, piatto e camera,
strato corrente, tasti luce / pausa / riprendi / annulla, presa smart con kWh di oggi e costo.

**Installazione:** la scheda non è ancora nel catalogo, quindi si aggiunge dal suo link: Impostazioni → Marketplace → **Add from link** (aggiungi da link) con `https://github.com/airox2001/printer-3d-card` (tipo: Dashboard).
Con HACS (Home Assistant 2026.10 e precedenti): HACS → ⋮ → Repository personalizzati, stesso link, categoria **Dashboard**.
A mano: copia `printer-3d-card.js` in `/config/www/` e aggiungi la risorsa `/local/printer-3d-card.js` (modulo JavaScript).

**Configurazione:** per provarla senza stampante:

```yaml
type: custom:printer-3d-card
demo: true
```

Con la stampante basta `entity` (il sensore di stato): gli altri sensori li cerca da sola. Le scritte sono in italiano; con `lang: en` diventano in inglese.

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `printer-3d-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

MIT for the code ([LICENSE](LICENSE)), SIL Open Font License 1.1 for the fonts ([OFL.txt](OFL.txt)).
