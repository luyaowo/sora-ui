# Sora UI

A mobile-first open-source design system, vector icon library, and React component kit built with zero heavy runtime dependencies.

**Live Documentation:** https://luyaowo.github.io/sora-ui/

## Architecture

Sora UI is organized as an npm-workspaces monorepo:

- **`@sora-ui/tokens`**: 60 calibrated color swatches (5 functional 9-step ramps derived from Brand Blue `#3072F6` + Neutrals), Light & Dark semantic CSS Variables, 7-level mobile typography scale, 4px/8px spacing, and 7-level container radius.
- **`@sora-ui/icons`**: 200 clean SVG & React icons built on a `48×48` optical grid and normalized to `currentColor` for seamless Light/Dark theming.
- **`@sora-ui/react`**: 35 mobile-first React 19 + TypeScript components across 6 categories (Foundation, Navigation, Data Entry, Data Display, Feedback, and Empty States), including 20 vector empty-state illustrations and 11 status illustrations.
- **`@sora-ui/docs`**: Interactive specification site featuring a 375px live mobile simulator, icon explorer, color derivation lab, and editorial foundation guidelines.

## Local Development

```bash
npm install
npm run dev      # Start interactive docs at http://localhost:4322
npm run build    # Production build -> apps/docs/dist
```

## License

[MIT](./LICENSE) © 2026 Luyao Fan
