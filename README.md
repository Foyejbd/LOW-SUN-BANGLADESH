# LOW SUN BANGLADESH

A Bangladesh-focused adaptation inspired by **Low Sun**, originally created by **[@brandongalang](https://github.com/brandongalang)**.

## Bangladesh regions

- **Dhaka City:** dense urban streets, flyover-inspired road layout and night city atmosphere.
- **Green Delta Village:** a countryside route inspired by Bangladesh's rice fields, waterways and rural roads.
- **Padma River Ghat:** a riverfront driving environment with waterfront scenery.
- **Chattogram Port:** an industrial harbour environment with cranes, cargo and container-yard scenery.

The four regions reuse and adapt the imported Low Sun world systems. Their names, selection flow and default start have been changed for LOW SUN BANGLADESH. More detailed Bangladesh-specific props, signage, traffic vehicles and missions remain in active development.

## Game direction

- **Driving:** free roam, arcade driving, drifting and crash challenges.
- **Platforms:** mobile and desktop browsers with WebGL 2.
- **Controls:** keyboard, touch and gamepad support from the original engine.
- **Vehicles planned:** cars, SUVs, sports cars, CNG auto-rickshaws, pedal rickshaws, motorcycles, buses, trucks, pickups and launches/ferries.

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
