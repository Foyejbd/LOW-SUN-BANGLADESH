# LOW SUN BANGLADESH

A Bangladesh-focused adaptation inspired by **Low Sun**, originally created by **[@brandongalang](https://github.com/brandongalang)**.

## Bangladesh regions

- **Dhaka City:** dense urban streets, flyover-inspired road layout, market-side streets and city lights.
- **Green Delta Village:** rice fields, waterways, rural roads, stilt houses and village scenery.
- **Padma River Ghat:** riverfront driving and waterfront scenery.
- **Chattogram Port:** an industrial harbour environment with cranes, cargo and container-yard scenery.
- **YEAR 2040:** a futuristic Dhaka-inspired night-city route with neon-lit streets, elevated expressway scenery and smart-city signboards. It currently reuses the existing city environment generator with a dedicated future-era lighting and sign treatment; bespoke futuristic 3D buildings and vehicles remain future work.

The game starts in Dhaka City. Use the in-game region selector to switch between the Bangladesh regions and the YEAR 2040 future-city map. These regions adapt the original Low Sun world systems and assets; bespoke Bangladesh architecture, local signage and additional environment details are still being developed.

## Driving and traffic

- Free-roam driving, drifting and arcade crash challenges.
- Bus, pickup, van, truck, tanker and service-vehicle traffic is mixed into normal traffic by default.
- Add `?engins=0` to disable the heavy-vehicle traffic mix on low-end devices.
- Keyboard, touch and gamepad support from the original engine.
- Mobile and desktop browsers with WebGL 2.

## Bangladesh crash challenges

The eight existing crash challenges have been renamed and mapped to Bangladesh regions:

1. Dhaka Rush Hour
2. Chattogram Gate Queue
3. Padma Bridge Jam
4. Dhaka Roadwork
5. Chattogram Dock Ring
6. Dhaka Night Line
7. Village Crossroads
8. Dhaka Highway Convoy

## Planned local vehicle pack

CNG auto-rickshaws, pedal rickshaws, motorcycles, local bus variants, SUVs and sports cars, pickups, launches and ferries are part of the planned Bangladesh vehicle expansion. These bespoke models and their vehicle-specific physics are not all implemented yet.

## Run locally

Serve the repository root over HTTP:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in a WebGL 2 browser.

## Build

GitHub Actions rebuilds the public browser engine from the editable source modules in `src/` using the pinned esbuild 0.28.2 compiler and `atelier/horizon/assembler.py`.

You can also run the build locally after installing esbuild 0.28.2:

```sh
python3 atelier/horizon/assembler.py
```

## Original inspiration and credits

- Original project: [Low Sun](https://github.com/lovisdotio/low-sun)
- Original creator credit: [@brandongalang](https://github.com/brandongalang)
- Original source licence: MIT. The original licence and copyright notices are retained in [LICENSE](LICENSE).

LOW SUN BANGLADESH is an independent Bangladesh-themed adaptation and is not an official project of the original creator.
