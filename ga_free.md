# GLBToolbox — Product Requirements Document

**Document:** `prd.md`  
**Product:** GLBToolbox  
**Repository:** https://github.com/hdmotionpersonal/GLBToolbox  
**Status:** Active Development  

## Current Status

**Version:** v0.2 (Animation & Materials)  
**Current Focus:** Animation System (Timeline, Keyframes, Playback)  
**Next Milestone:** Material Editor with live preview  
**Blockers:** None  

**Product Owner:** hdmotionpersonal  
**Tech Lead:** Community  
**Design Lead:** Community  
**License:** MIT  

## Changelog

- **2026-06-25 (v0.2):** Renamed to GLBToolbox. Completed Iteration 1 (Foundation MVP).
- **2026-01-XX (v0.1):** Initial draft PRD.

---

## 1. Product Overview

GLBToolbox is a desktop viewer, editor and inspector for glTF/GLB files. The product is positioned as a focused, fast and developer-friendly alternative to heavy DCC tools such as Blender and commercial glTF-specific tools such as Gestaltor.

The application should make common glTF/GLB workflows simple:

- open and inspect `.gltf` / `.glb` files;
- navigate scene hierarchy;
- select objects in viewport and outliner;
- inspect transforms, meshes, materials, animations and metadata;
- edit animation and material properties;
- validate, optimize and export production-ready files.

The product should stay narrow enough to remain fast and understandable, but professional enough for real web, AR, VR and game-development workflows.

---

## 2. Goals

### 2.1. Primary Goals

- Provide a clean desktop app for inspecting and editing glTF/GLB files.
- Offer a better focused UX than Blender for glTF-specific work.
- Support a professional animation and material workflow.
- Add optimization tools comparable to Gestaltor-level workflows.
- Keep the project free, open-source and community-extensible.

### 2.2. Non-goals

- Replace Blender or full DCC packages.
- Become a general-purpose 3D modelling tool.
- Build a cloud-first product in the early versions.
- Support mobile platforms before the desktop workflow is mature.

---

## 3. Target Users

### 3.1. Primary Users

- WebGL / Three.js developers.
- AR / VR developers.
- glTF pipeline engineers.
- Technical artists working with real-time assets.
- Frontend developers who need to inspect and debug exported 3D assets.

### 3.2. Secondary Users

- Designers who need a quick GLB previewer.
- Open-source contributors.
- Educators and students learning real-time 3D formats.

---

## 4. Core User Stories

### 4.1. File Viewing

As a user, I want to open a `.glb` or `.gltf` file and immediately see it in a 3D viewport, so I can verify that the file loads correctly.

### 4.2. Scene Inspection

As a user, I want to inspect the scene hierarchy, select objects, and see their transform and metadata, so I can understand the structure of a model.

### 4.3. Animation Editing

As a user, I want to view, play, scrub and edit glTF animations, so I can correct simple timing/keyframe issues without opening a full DCC tool.

### 4.4. Material Editing

As a user, I want to inspect and edit PBR material properties, assign textures and preview changes live, so I can tune assets for real-time rendering.

### 4.5. Optimization

As a user, I want one-click optimization presets and detailed optimization reports, so I can reduce file size and improve runtime performance.

### 4.6. Export

As a user, I want to export the modified and optimized GLB/GLTF file without data loss, so I can safely use it in production pipelines.

---

## 5. Functional Requirements

### 5.1. File Operations

- Open `.glb` and `.gltf` files.
- Support drag & drop file loading.
- Display loading progress and errors.
- Preserve original scene data unless explicitly modified.
- Export edited files.
- Export optimized files.
- Show file statistics: nodes, meshes, materials, textures, animations, triangles, file size.

### 5.2. Viewport

- Render scene using Three.js / React Three Fiber.
- Support orbit / pan / zoom camera controls.
- Support object selection from viewport.
- Show selection highlight using `BoxHelper`.
- Sync viewport selection with outliner selection.
- Maintain 60 FPS for typical scenes.
- Provide basic lighting / environment defaults for readable preview.

### 5.3. Outliner

- Parse glTF scene into a tree structure.
- Display nodes, meshes, cameras, lights and other scene objects.
- Use clear object-type icons.
- Support selection from hierarchy.
- Support expand / collapse.
- Sync selected node with inspector and viewport.

### 5.4. Inspector

- Show selected object properties.
- Show transform values: translation, rotation, scale.
- Show mesh and material references.
- Show animation channels where applicable.
- v0.1: transform properties are read-only.
- v0.2+: enable editing where safe.

### 5.5. Animation System

- Parse glTF animations into Three.js `AnimationMixer`.
- Show animation clips in a timeline.
- Provide playback controls:
  - play;
  - pause;
  - stop;
  - loop.
- Support timeline scrubbing.
- Support basic keyframe operations:
  - add;
  - delete;
  - move.
- Support basic curve editor.
- Support multi-selection for group animation workflows.

### 5.6. Material Editor

- Show PBR material properties.
- Support live preview on model and preview sphere.
- Support texture loading and assignment.
- Support UV transform editing.
- Support material variants.
- Keep material edits reversible through undo/redo.

### 5.7. Optimization Tools

- Integrate `gltf-transform`.
- Support prune: remove unused data.
- Support dedup: merge duplicate resources.
- Support weld: merge vertices.
- Support Draco compression.
- Support Meshopt compression.
- Support KTX2 texture conversion.
- Provide one-click optimization presets.
- Generate optimization reports.

### 5.8. Validation

- Integrate glTF validator.
- Display errors, warnings and hints.
- Provide debug visualizations where possible.
- Show validation report before export.

### 5.9. Undo / Redo

- Support undo/redo for editing actions.
- Prioritize material, transform and animation edits.
- Avoid destructive operations without confirmation.

### 5.10. Keyboard Shortcuts

- `Ctrl/Cmd + Z`: Undo
- `Ctrl/Cmd + Y` / `Ctrl/Cmd + Shift + Z`: Redo
- `Delete`: Delete selected object
- `F`: Focus camera on selected object
- `Space`: Play/Pause animation
- `1`: Switch to Move transform mode
- `2`: Switch to Rotate transform mode
- `3`: Switch to Scale transform mode
- `Ctrl/Cmd + S`: Save/Export file
- `Ctrl/Cmd + O`: Open file dialog
- `Ctrl/Cmd + K`: Open command palette
- `Esc`: Deselect / Cancel operation

---

## 6. Technical Architecture

### 6.1. Technology Stack

- **Frontend:** React + TypeScript.
- **3D rendering:** Three.js + React Three Fiber.
- **State management:** Zustand.
- **Desktop shell:** Tauri v2.
- **Backend:** Rust.
- **Styling:** Tailwind CSS v4 with custom Soft UI theme.
- **Build tooling:** Vite.
- **Optimization:** gltf-transform.
- **License:** MIT.

### 6.2. Project Structure

```text
GLBToolbox/
├── src/
│   ├── main.tsx                 # Entry point
│   ├── App.tsx                  # Root component
│   ├── App.css                  # Tailwind v4 + Soft UI theme
│   ├── components/
│   │   ├── Layout.tsx           # Main layout / panels
│   │   ├── Viewport.tsx         # 3D viewport / R3F Canvas
│   │   ├── Outliner.tsx         # Scene hierarchy
│   │   ├── Inspector.tsx        # Properties panel
│   │   ├── Toolbar.tsx          # Top toolbar
│   │   ├── StatusBar.tsx        # Bottom status bar
│   │   ├── Timeline.tsx         # Animation timeline / v0.2
│   │   └── MaterialEditor.tsx   # Material editor / v0.2
│   ├── hooks/
│   │   ├── useScene.ts          # Scene state
│   │   ├── useViewport.ts       # Camera controls
│   │   ├── useAnimation.ts      # Animation state / v0.2
│   │   └── useFile.ts           # File operations
│   ├── store/
│   │   └── useEditorStore.ts    # Zustand store: scene, selection, loading
│   ├── utils/
│   │   ├── sceneParser.ts       # glTF → node tree parser
│   │   ├── gltfLoader.ts        # File loading
│   │   ├── gltfExporter.ts      # Export / v0.2
│   │   ├── optimizer.ts         # Optimization / v0.3
│   │   └── math.ts              # Math utilities
│   └── types/
│       └── scene.ts             # TypeScript scene types
├── src-tauri/                   # Rust backend / Tauri
│   ├── src/
│   │   ├── main.rs
│   │   ├── commands.rs
│   │   └── optimizer.rs
│   ├── Cargo.toml
│   └── tauri.conf.json
├── public/
│   └── static assets
├── package.json
├── vite.config.ts
├── tsconfig.json
├── prd.md                       # This document
├── README.md
├── LICENSE
└── .gitignore
```

### 6.3. State Model

Main Zustand store should include:

- loaded file metadata;
- parsed glTF scene;
- scene graph tree;
- selected object ID;
- viewport state;
- animation clips and playback state;
- material editor state;
- loading and error state;
- undo/redo history;
- optimization report state.

### 6.4. Data Flow

```text
User action
  ↓
File picker / drag & drop
  ↓
useFile hook
  ↓
gltfLoader
  ↓
Three.js GLTFLoader
  ↓
sceneParser
  ↓
Zustand editor store
  ↓
Viewport + Outliner + Inspector
  ↓
User edits
  ↓
Store update + undo stack
  ↓
Renderer refresh
  ↓
Export / optimize / validate
```

---

## 7. UI/UX Design System

### 7.1. Design Direction

Default theme: **Information-first Soft UI**.

The UI should feel professional, dark, dense and calm. Soft UI / neumorphic effects are allowed, but they must not reduce readability. The interface is an editor, not a decorative landing page.

Design priorities:

- high information density;
- readable hierarchy;
- clear selected states;
- low visual noise;
- fast access to common operations;
- consistent spacing and panel rhythm.

### 7.2. Color Palette

Dark theme is default.

```css
:root {
  --color-bg: #14171c;
  --color-bg-elevated: #1b2028;
  --color-bg-inset: #101318;

  --color-panel: #1e242d;
  --color-panel-raised: #242b35;
  --color-panel-border: rgba(255, 255, 255, 0.07);

  --color-text-primary: #eef2f8;
  --color-text-secondary: #aab3c2;
  --color-text-muted: #6f7a89;

  --color-accent: #7aa2ff;
  --color-accent-hover: #93b4ff;
  --color-accent-active: #5f86e8;

  --color-danger: #ff6b7a;
  --color-warning: #ffc86b;
  --color-success: #6ee7a8;

  --shadow-raised:
    8px 8px 18px rgba(0, 0, 0, 0.38),
    -6px -6px 14px rgba(255, 255, 255, 0.035);

  --shadow-inset:
    inset 6px 6px 12px rgba(0, 0, 0, 0.42),
    inset -4px -4px 10px rgba(255, 255, 255, 0.035);
}
```

**Note:** Color palette updated in v0.2 to cooler, more professional tones.

### 7.3. Typography

```css
:root {
  --font-ui:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  --font-mono:
    "JetBrains Mono",
    "SFMono-Regular",
    Consolas,
    monospace;

  --text-xs: 11px;
  --text-sm: 12px;
  --text-md: 13px;
  --text-lg: 15px;

  --line-tight: 1.2;
  --line-normal: 1.45;
}
```

### 7.4. Spacing

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
}
```

### 7.5. Components

#### Panel — Raised

```css
.panel {
  background: var(--color-panel);
  border: 1px solid var(--color-panel-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-raised);
  color: var(--color-text-primary);
}
```

#### Panel — Pressed / Inset

```css
.panel-inset {
  background: var(--color-bg-inset);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-inset);
}
```

#### Button — Soft

```css
.button-soft {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 32px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-panel-border);
  border-radius: var(--radius-md);
  background: var(--color-panel-raised);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-raised);
  transition:
    background 120ms ease,
    transform 120ms ease,
    box-shadow 120ms ease;
}

.button-soft:hover {
  background: #2a3240;
}

.button-soft:active {
  transform: translateY(1px);
  box-shadow: var(--shadow-inset);
}
```

#### Input

```css
.input {
  min-height: 30px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-panel-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-inset);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-inset);
}

.input::placeholder {
  color: var(--color-text-muted);
}

.input:focus {
  outline: 1px solid var(--color-accent);
}
```

### 7.6. Default Layout

```text
┌──────────────────────────────────────────────────────────────┐
│ Toolbar                                                      │
├───────────────┬───────────────────────────────┬──────────────┤
│ Outliner      │ Viewport                       │ Inspector    │
│               │                               │              │
│               │                               │              │
├───────────────┴───────────────────────────────┴──────────────┤
│ Timeline / Animation controls                                │
├──────────────────────────────────────────────────────────────┤
│ StatusBar                                                     │
└──────────────────────────────────────────────────────────────┘
```

---

## 8. Development Roadmap

### Phase 1: Foundation / v0.1 — Completed

**Goal:** working MVP with basic viewport and file I/O.

**Completed features:**

- [x] Initialize Tauri + React 19 + TypeScript project
- [x] Configure Tailwind CSS v4 with custom Soft UI theme
- [x] Set up Zustand store for scene management
- [x] Create basic layout component with three panels
- [x] Implement 3D viewport with Three.js / React Three Fiber
- [x] Add glTF/GLB file loading via drag & drop
- [x] Add file open via toolbar button
- [x] Scene hierarchy / Outliner with object-type icons
- [x] Basic Inspector with read-only transform properties
- [x] StatusBar with statistics (vertices, triangles)
- [x] Interactive selection (Outliner ↔ Viewport sync)
- [x] BoxHelper for selected-object highlight
- [x] Expand/collapse in Outliner
- [x] Three-point lighting (Ambient + 2 Directional + Point)
- [x] Error handling for broken/unsupported files
- [x] Loading progress indicator

**Result:** Alpha release for internal testing. Browser-based testing available at http://localhost:1420

### Phase 2: Animation & Materials / v0.2 — Current Phase

**Goal:** professional-grade animation and material editing.

Weeks 1–3: Animation System

- Animation parser: glTF animations → Three.js `AnimationMixer`.
- Timeline UI component at the bottom of the screen.
- Keyframe editor: add / delete / move.
- Playback controls: play / pause / stop / loop.
- Basic curves editor.
- Multi-selection for group animation.

Weeks 4–6: Material Editor

- PBR material properties UI.
- Live preview with 3D sphere.
- Texture loading and assignment.
- UV transform editor.
- Material variants support.

Weeks 7–8: Integration

- Connect animation to viewport.
- Connect materials to renderer.
- Add undo/redo system.
- Optimize performance.

**Result:** beta release for public testing.

### Phase 3: Optimization Tools / v0.3

**Goal:** Gestaltor-level optimization capabilities.

Weeks 9–10: Optimization Engine

- Integrate `gltf-transform`.
- Prune unused data.
- Deduplicate repeated resources.
- Weld vertices.

Weeks 11–12: Compression

- Draco compression.
- Meshopt compression.
- KTX2 texture conversion.
- One-click optimization presets.

Weeks 13–14: Validation

- glTF validator integration.
- Statistics panel.
- Debug visualizations.
- Export optimization report.

**Result:** v1.0 stable release.

### Phase 4: Advanced Features / v0.4+

Future scope:

- Node-based material editor.
- Batch processing for multiple files.
- Plugin system.
- Scripting API: JavaScript / Python.
- Optional cloud sync.
- Collaborative editing.

---

## 9. Success Metrics

### 9.1. Technical Metrics

Performance:

- 60 FPS viewport for 100k-triangle scenes.
- File load time under 2 seconds for typical assets.
- Memory usage under 500 MB for typical scenes.

Quality:

- Crash rate below 0.1%.
- 100% glTF 2.0 spec compliance target.
- Zero data-loss incidents.

### 9.2. User Metrics

Adoption:

- 1,000 GitHub stars in the first 3 months.
- 100+ weekly active users.
- 10+ external contributors.

Satisfaction:

- 4.5+ stars on GitHub.
- Positive reviews on Product Hunt / Hacker News.
- Mentions in the glTF community.

### 9.3. Sustainability Metrics

Open source:

- 5+ sponsors on GitHub Sponsors.
- Hosting / infrastructure costs covered.
- Active community support.

### 9.4. Security

- **Offline-First:** No internet required (except optional updates)
- **Privacy:** No telemetry by default (opt-in only)
- **Open Source:** All code auditable (MIT license)
- **Data Integrity:** Zero data-loss policy with undo/redo

### 9.5. Accessibility

- **Keyboard Navigation:** Full support for all major operations
- **Screen Readers:** Basic support via ARIA labels
- **High Contrast:** Optional high-contrast mode
- **Font Scaling:** Support for 80% - 200% UI scaling
- **Color Blindness:** Avoid color-only indicators

---

## 10. Risks & Mitigations

### 10.1. Technical Risks

#### Risk: Three.js performance issues with large scenes

Mitigation:

- Implement LOD.
- Use instancing for repeated meshes.
- Add progressive loading for huge files.

#### Risk: Tauri v2 instability

Mitigation:

- Keep Electron fallback as contingency if critical bugs appear.
- Participate in Tauri Discord / issue tracker.
- Update regularly to latest stable versions.

#### Risk: glTF spec changes

Mitigation:

- Follow Khronos glTF working group updates.
- Keep architecture modular.
- Delegate compatibility-heavy operations to `gltf-transform` where possible.

### 10.2. Project Risks

#### Risk: Scope creep

Mitigation:

- Keep strict MVP scope per iteration.
- Use community voting for feature prioritization.
- Run quarterly roadmap reviews.

#### Risk: Burnout / solo developer overload

Mitigation:

- Open-source from day one.
- Encourage community contributions.
- Use realistic timelines with buffers.

#### Risk: Competition from Blender and commercial tools

Mitigation:

- Focus on the niche: glTF-specific workflow.
- Offer superior UX for web / AR / VR developers.
- Keep a free and open-source advantage.

---

## 11. Open Questions

1. **Distribution:** GitHub Releases only, or also Homebrew / Flatpak / Snap?
2. **Telemetry:** Opt-in analytics for feature usage? (controversial for privacy)
3. **Monetization:** Donations only, or paid Pro version?
4. **Pro Features:** If Pro exists, which features belong there? (optimization presets? batch processing?)
5. **Platform Support:** Linux Wayland vs X11 priority?
6. **Mobile:** Future iOS / Android version, or stay desktop-only?
7. **Plugin System:** Community plugins or curated marketplace?

---

## 12. Appendix

### 12.1. Competitor Analysis

#### Gestaltor

Strengths:

- Strong inspection workflow.
- Optimization tools.
- Khronos-backed credibility.

Weaknesses:

- Weak animation workflow.
- Weak material editing workflow.
- Desktop-only.
- Commercial barrier.

Market:

- Professional glTF developers.

#### Blender

Strengths:

- Full-featured.
- Free.
- Huge community.

Weaknesses:

- Steep learning curve.
- Overkill for simple glTF inspection/editing.
- Not optimized around glTF-specific debugging.

Market:

- General 3D artists.

#### Babylon.js Sandbox

Strengths:

- Web-based.
- Instant preview.

Weaknesses:

- No serious editing.
- Requires internet.
- Mostly preview-only.

Market:

- Quick preview users.

#### Three.js Editor

Strengths:

- Native Three.js support.

Weaknesses:

- Abandoned / under-maintained.
- Buggy.
- Limited feature set.

Market:

- Three.js developers, currently underserved.

### 12.2. Design Inspiration

- Linear.app — modern B2B UI.
- Raycast — command palette and speed.
- Blender 4.x — professional DCC layout.
- Figma — collaboration and polish.
- Ableton Live — dark theme and information density.
- Softimage XSI — modular panels and dense professional UI.

### 12.3. Glossary

- **glTF:** GL Transmission Format, a 3D file format.
- **GLB:** Binary glTF, usually stored as a single file.
- **PBR:** Physically Based Rendering.
- **IBL:** Image-Based Lighting.
- **TRS:** Translation, Rotation, Scale.
- **Morph Target:** Shape key for vertex animation.
- **Draco:** 3D mesh compression by Google.
- **Meshopt:** Mesh optimization library.
- **KTX2:** Texture compression format based on Basis Universal.
- **R3F:** React Three Fiber.

---

## 13. Approval

**Product Owner:** hdmotionpersonal  
**Tech Lead:** Community  
**Design Lead:** Community  

**Status:** Active Development — v0.1 completed, v0.2 in progress  
**Repository:** https://github.com/hdmotionpersonal/GLBToolbox  
**Last Updated:** 2026-06-25  
**Next Review:** TBD

This document is living documentation and should evolve as the project grows. Contributors are invited to suggest improvements through GitHub Issues and Pull Requests.
