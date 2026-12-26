# LOW SUN BANGLADESH

A Bangladesh-focused driving game adaptation based on [Low Sun](https://github.com/lovisdotio/low-sun), an MIT-licensed WebGL 2 driving and crash game by Lovis Odin.

## Project direction

- Bangladesh-inspired environments: Dhaka streets, village roads, highways, riverbanks and industrial port areas.
- Vehicle roster: cars, SUVs, sports cars, CNGs, rickshaws, motorcycles, buses, trucks, pickups and launches/ferries.
- Gameplay direction: driving simulation, arcade drifting/crashes and open-world free roam with missions.
- Responsive controls and graphics settings for Android/iOS browsers and desktop.

## Source import

The original project contains large binary assets and a generated WebGL engine bundle. The GitHub integration used to maintain this repository can write text files but cannot transfer those binary files directly. Use the **Import Low Sun source** workflow in the Actions tab to copy the complete upstream repository, including its binary assets, into this repository.

After the import finishes, the upstream engine and assets will be available for the Bangladesh adaptation work.

## Run locally

After importing the upstream source, serve the repository root over HTTP:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser with WebGL 2 support.

## Attribution and licence

The upstream engine and assets are distributed under the MIT License. The original copyright and licence notice must remain included in this repository. See [LICENSE](LICENSE) after the source import.

This repository is an adaptation project. Bangladesh-specific additions and modifications will be documented separately.
