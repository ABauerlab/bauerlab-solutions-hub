# AI Development Rules - BauerLab

This document outlines the technical stack and development standards for the BauerLab project.

## Tech Stack

- **Framework**: Next.js (App Router) with static export (`output: "export"`), no Node.js server in production.
- **Language**: TypeScript throughout.
- **Styling**: Tailwind CSS for utility-first styling and responsive design.
- **UI Components**: shadcn/ui (built on Radix UI) for accessible, unstyled components.
- **Animations**: CSS transitions, plus one spring animation in `src/components/VitrineHero.tsx`. Everything respects `prefers-reduced-motion`.
- **Icons**: Lucide React for a consistent and lightweight icon set.
- **Routing**: Next.js App Router (`app/`) with `next/link` and `next/navigation`. Page content components live in `src/views/` (not `src/pages/`, to avoid colliding with Next's legacy Pages Router).

## Library Usage Rules

### 1. Styling & Layout
- **Rule**: Always use Tailwind CSS utility classes. Avoid writing custom CSS in `.css` files unless defining global variables in `app/globals.css`.
- **Rule**: Use the `cn()` utility from `src/lib/utils.ts` for conditional class merging.
- **Rule**: Follow the palette in `app/globals.css`: light background, near-black violet ink and a single accent, `primary` (brand violet). The `.tinta` and `.violeta` classes switch the same tokens for dark and violet bands.
- **Rule**: Use the type classes `titulo-1`, `titulo-2`, `titulo-3` and `texto`, and the buttons `botao-cheio` and `botao-linha`. No gradients, glows, uppercase labels above headings or cards with an icon in a square.

### 2. UI Components
- **Rule**: Prioritize using existing shadcn/ui components located in `src/components/ui/`.
- **Rule**: Keep components small and focused. Create new files in `src/components/` for reusable logic.

### 3. Icons
- **Rule**: Use `lucide-react` for all icons.
- **Rule**: Maintain consistent sizing (usually `size={20}` or `size={24}`) and stroke width.

### 4. Animations
- **Rule**: Content must be visible without JavaScript. Do not hide sections waiting for scroll.
- **Rule**: Any file using `useState` or other client-only hooks must start with `"use client"`. Keep everything else as server components.

### 5. Routing & Navigation
- **Rule**: Each route lives in `app/<route>/page.tsx` as a server component that exports `metadata` (via `pageMetadata()` from `src/lib/metadata.ts`) and renders the corresponding view from `src/views/`.
- **Rule**: Use `next/link`'s `Link` for internal navigation and `usePathname()` from `next/navigation` for route-based logic.

### 6. SEO / structured data
- **Rule**: Every route must call `pageMetadata()` with a unique title/description.
- **Rule**: Service pages come from `src/lib/paginas-servico.ts` and `src/views/Servico.tsx`, which already add `BreadcrumbList`, `Service` and a visible FAQ with `FAQPage` JSON-LD.
- **Rule**: New routes go into `app/sitemap.ts`. `app/llms.txt/route.ts` is generated from the same data as the pages.

### 7. Portfolio
- **Rule**: Projects live in `src/data/portfolio.json`. Never add screenshots by hand: run `npm run vitrine -- <slug>`.
- **Rule**: Ad results live in `src/lib/campanhas.ts`.

### 8. Project Structure
- **Routes**: `app/<route>/page.tsx`.
- **View components**: `src/views/`.
- **Reusable components**: `src/components/`.
- **Hooks**: `src/hooks/`.
- **Assets**: `src/assets/` (always WebP for photos/screenshots, max ~300KB for portfolio cards).

### 9. Never fabricate data
- **Rule**: No metric, award, certification, or testimonial goes on the site unless it is real and confirmed. Missing real data gets an explicit `{{PENDENTE: ...}}` placeholder, never an invented number.

---
*Follow these rules to maintain the "BauerLab" standard: Precise, Integrated, and High-Performance.*
