# cstack landing page

Landing page for cstack, a plugin for Codex and Claude Code. Vite, React 19 and
TypeScript (strict), with plain CSS.

## Run

```bash
npm install
npm run dev        # development server
npm run typecheck  # tsc --noEmit
npm run build      # typecheck and build to dist/
npm run preview    # serve the build
```

Node 20.19 or later; `.nvmrc` pins the version CI uses.

## Deploy

Vercel, from the `main` branch. `vercel.json` sets the framework and the cache
headers; the build needs no environment variables. CI runs the same build on
every push and pull request.

## Structure

- `src/sections/`: page sections, in the order `App.tsx` renders them
- `src/components/`: Nav, Terminal, SkillCatalog, CommandBlock, BeamCards
- `src/components/effects/`: wrappers around the effect libraries
- `src/data/`: skills, install commands, model roles, 1.0 matrix, terminal sessions
- `src/styles/site.css`: the prototype's CSS. Breakpoints are container queries on `.page`
- `src/styles/base.css`: page background, accent color and small additions

`bot-avatars`, `distortion-waves` and `border-beam` load on demand. Their space is reserved, so
the layout does not move when they arrive.

## Effect libraries

All MIT, by Jakub Antalik.

| Package | Docs | Source |
|---|---|---|
| metal-fx | https://libraries.dev/metal | https://github.com/Jakubantalik/metal-fx |
| thinking-orbs | https://libraries.dev/orbs | https://github.com/Jakubantalik/Libraries.dev |
| bot-avatars | https://libraries.dev/bots | https://github.com/Jakubantalik/Libraries.dev |
| distortion-waves | https://libraries.dev/waves | https://github.com/Jakubantalik/Libraries.dev |
| border-beam | https://libraries.dev/beam | https://github.com/Jakubantalik/Libraries.dev |

## Smooth scroll

[Lenis](https://lenis.dev/) (MIT, by darkroom.engineering), set up in `App.tsx`:
https://github.com/darkroomengineering/lenis

## Credits

cstack is inspired by pstack, by Lauren Tan (@poteto), and ganeko-skills, by
Yudi Ganeko.
