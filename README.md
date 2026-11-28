# ANIME CHASSIS LAB

Browser-based 3D human anatomy atlas, inside-out muscle builder, and VRM mannequin poser.

**Live App:** [icandonoshit.github.io/ANIME-CHASSIS-LAB](https://icandonoshit.github.io/ANIME-CHASSIS-LAB/)

---

## Notice

> ### **THE ENTIRE INTERFACE AND CODEBASE WERE GENERATED WITH AI.**
>
> This is a personal hobby tool created to study muscles and anatomy. It does not claim to be a finished or professional product, and no ongoing support or updates are guaranteed. It is published as-is in case someone else finds it useful.
>
> ### **NONE OF THE 3D MODELS ARE AI-GENERATED.**
>
> | Asset Group | Origin | License |
> | :--- | :--- | :--- |
> | Human skeleton, 141 muscles, and internal organs (`*.glb`) | Open-source **BodyParts3D** dataset (© DBCLS), packaged via `organui/*` | **CC-BY-SA-2.1-JP** |
> | Male and female base mannequins (`mannequin-male.vrm`, `mannequin-female.vrm`) | Exported manually from **VRoid Studio v2.17** | Author-created |

---

## Screenshots

| Realistic 3D Atlas | Step-by-Step Builder |
| :---: | :---: |
| ![Realistic 3D Atlas](./docs/screenshots/atlas.jpg) | ![Step-by-Step Builder](./docs/screenshots/builder.jpg) |

| Organs (Step-by-Step) | 3D Anime Mannequin |
| :---: | :---: |
| ![Organs (Step-by-Step)](./docs/screenshots/organs.jpg) | ![3D Anime Mannequin](./docs/screenshots/mannequin.jpg) |

<details>
<summary>Built-in Guide</summary>

![Built-in Guide](./docs/screenshots/guide.jpg)

</details>

---

## Modules

| Module | Description |
| :--- | :--- |
| **Realistic 3D Atlas** | Full skeleton and 141 muscles with 50/50 écorché split mode, layer toggles, and anatomy reference cards. |
| **Step-by-Step Builder** | Inside-out muscle assembly so superficial muscles do not cover deep layers (57 full-body steps and 9 regional modules). |
| **Organs (Step-by-Step)** | Progressive inside-out view of major internal organs, vessels, heart, lungs, digestive, and urinary systems. |
| **3D Anime Mannequin** | Built-in male and female VRM mannequins, custom `.vrm` / `.glb` file loading, FK/IK posing, finger joint controls, and custom pose saving. |

### Shading & Interface

- **Shading modes:** `Realistic`, `Gypsum`, and `Cel`
- **Languages:** `EN` (default) and `RU` (live switch without reloading WebGL scenes)
- **Offline capable:** All 3D models are bundled locally under `public/models/`

---

## Running Locally

### Development server

```bash
npm install
npm run dev
```

### Production build + local static server

```bash
npm install
npm run build
node server.mjs
```

On Windows, `start.bat` launches `node server.mjs` after building.

---

## GitHub Pages

The workflow in [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) builds `dist/` with relative asset paths (`base: './'`) and deploys automatically when **Settings → Pages → Source** is set to **GitHub Actions**.

---

## License & Attribution

| Scope | License | Details |
| :--- | :--- | :--- |
| Application source code (`src/`) | **MIT** | [LICENSE](./LICENSE) |
| 3D anatomy & organ meshes (`public/models/*.glb`) | **CC-BY-SA-2.1-JP** | [public/models/ATTRIBUTION.md](./public/models/ATTRIBUTION.md) |
| Base VRM mannequins (`public/models/*.vrm`) | VRoid Studio v2.17 exports | [public/models/ATTRIBUTION.md](./public/models/ATTRIBUTION.md) |
