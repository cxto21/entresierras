# Active Context: Next.js Starter Template

## Current State

**Template Status**: ✅ Ready for development

The template is a clean Next.js 16 starter with TypeScript and Tailwind CSS 4. It's ready for AI-assisted expansion to build any type of application.

## Recently Completed

- [x] Navbar responsive con menú hamburguesa para mobile
  - Botón de 3 líneas (hamburger) visible solo en pantallas < 768px
  - Animación de transición al abrir/cerrar menú
  - Links de navegación se despliegan verticalmente
  - Cierre automático del menú al hacer click en un link
  - Componente extraído a `src/app/components/Navbar.tsx` (client component)
- [x] Landing page completa para inmobiliaria "Entre Sierras" (Unquillo, Córdoba)
  - Navbar fija con logo y links de navegación
  - Hero con gradiente de sierras y logo destacado
  - Sección de estadísticas (strip verde)
  - Sección "Nosotros" con dirección en Unquillo
  - Sección "Zonas" (Unquillo, Mendiolaza, Villa Allende, Río Ceballos, Cabaña)
  - Cartas de propiedades destacadas con hover effects
  - Sección de servicios sobre fondo verde oscuro
  - Formulario de contacto + info de ubicación + mapa embed
  - Footer completo con zonas y servicios
  - Paleta verde serrano + tierra cordobesa
  - Fuentes: Playfair Display (títulos) + Inter (cuerpo)
- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Home page | ✅ Ready |
| `src/app/layout.tsx` | Root layout | ✅ Ready |
| `src/app/globals.css` | Global styles | ✅ Ready |
| `src/app/components/Navbar.tsx` | Navbar con menú hamburguesa mobile | ✅ Ready |
| `.kilocode/` | AI context & recipes | ✅ Ready |

## Current Focus

The template is ready. Next steps depend on user requirements:

1. What type of application to build
2. What features are needed
3. Design/branding preferences

## Quick Start Guide

### To add a new page:

Create a file at `src/app/[route]/page.tsx`:
```tsx
export default function NewPage() {
  return <div>New page content</div>;
}
```

### To add components:

Create `src/components/` directory and add components:
```tsx
// src/components/ui/Button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-600 text-white rounded">{children}</button>;
}
```

### To add a database:

Follow `.kilocode/recipes/add-database.md`

### To add API routes:

Create `src/app/api/[route]/route.ts`:
```tsx
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}
```

## Available Recipes

| Recipe | File | Use Case |
|--------|------|----------|
| Add Database | `.kilocode/recipes/add-database.md` | Data persistence with Drizzle + SQLite |

## Pending Improvements

- [ ] Add more recipes (auth, email, etc.)
- [ ] Add example components
- [ ] Add testing setup recipe

## Session History

| Date | Changes |
|------|---------|
| 2026-03-28 | Navbar extraída a componente client con menú hamburguesa para mobile |
| Initial | Template created with base setup |
