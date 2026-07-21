# Token system

## Primitive palette

| Role | Value |
| --- | --- |
| Deep canvas | `#182329` |
| Header / dark surface | `#263238` |
| Raised dark surface | `#303e44` |
| Dark-surface text | `#eeffff` |
| Dark-surface muted text | `#b0bec5` |
| Dark-surface accent | `#80cbc4` |
| Reading-surface accent | `#00796b` / `#00695c` |
| Reading surface | `#fafcfc` |
| Subtle reading surface | `#f1f5f5` |
| Reading text | `#263238` |
| Reading muted text | `#526168` |

## Semantic model

`src/styles/global.css` maps primitives to surface, text, accent, link, focus, border, and shadow roles. Components consume semantic roles rather than sharing one raw accent across light and dark surfaces. Legacy `--color-*` variables remain as temporary aliases so older content styles do not regress.

The article and About layouts are explicit reading surfaces. The header, cards, biography, and footer use the dark-surface roles. Astro/Shiki uses the repository-owned `fredly-web` theme, and Giscus remains light to match the article surface.

## Fredly syntax palette

| Editor role | Color | Web use |
| --- | --- | --- |
| String / success | `#C3E88D` | AI badge, code strings, success accent |
| Punctuation / syntax | `#89DDFF` | code punctuation, code-block edge, decorative grid |
| Function / info | `#82AAFF` | Backend badge, functions, info accent |
| Storage / special | `#C792EA` | Dev Log badge, special accent |
| Type / warning | `#FFCB6B` | CS badge, types, warning accent |
| Number / operator | `#F78C6C` | code numbers and operators |
| Property / danger | `#F07178` | properties, danger/emphasis accent |

Exact bright editor colors are used as text only on dark surfaces. Reading-surface content uses darker companion colors. The original Fredly comment `#546E7A` is replaced by `#B0BEC5` on the web for a 6.90:1 contrast ratio.

## Category pairs

| Category | Background | Foreground |
| --- | --- | --- |
| Backend | `#2B3A4D` | `#82AAFF` |
| AI Engineering | `#33443A` | `#C3E88D` |
| Computer Science | `#4A432E` | `#FFCB6B` |
| Dev Log | `#403449` | `#C792EA` |

The category data model now carries foreground and background separately, avoiding inaccessible white text on saturated colors.
