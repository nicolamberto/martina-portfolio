# Martina Portfolio

Portfolio personal SPA para Martina, diseñadora gráfica. Construido con Next.js App Router.

## Stack tecnológico

| Tecnología | Versión |
|---|---|
| Next.js | 16 (App Router) |
| React | 19 |
| TypeScript | 5 |
| Tailwind CSS | 4 |
| Framer Motion | 12 |
| Lucide React | — |
| clsx | — |

## Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build producción
npm run build

# Lint
npm run lint
```

## Estructura de carpetas

```
src/
├── app/
│   ├── globals.css        # Estilos globales + tokens Tailwind
│   ├── layout.tsx         # Layout raíz (Header + Footer)
│   └── page.tsx           # Página principal (composición de secciones)
│
├── assets/
│   ├── images/            # Imágenes (vacío, para etapa 2)
│   ├── icons/             # Iconos propios (vacío, para etapa 2)
│   ├── logos/             # Logos (vacío, para etapa 2)
│   └── fonts/             # Fuentes locales (vacío, para etapa 2)
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Nav fija con menú mobile
│   │   ├── Footer.tsx          # Footer con redes sociales
│   │   └── SectionWrapper.tsx  # Contenedor de secciones
│   ├── sections/
│   │   ├── HeroSection.tsx     # Hero con grilla de fondo
│   │   ├── ProjectsSection.tsx # Grid con filtros por categoría
│   │   ├── ServicesSection.tsx # Cards de servicios
│   │   ├── AboutSection.tsx    # Info personal + skills + tools
│   │   └── ContactSection.tsx  # Formulario placeholder + CTA
│   └── ui/
│       ├── AnimatedSection.tsx # Wrapper de animación Framer Motion
│       ├── Badge.tsx           # Etiqueta reutilizable
│       ├── Button.tsx          # Botón con variantes y loading
│       └── ProjectCard.tsx     # Card de proyecto con imagen placeholder
│
├── data/
│   ├── nav.ts            # Links de navegación y redes sociales
│   ├── projects.ts       # Proyectos mock + categorías
│   ├── services.ts       # Servicios mock
│   └── skills.ts         # Skills y herramientas
│
├── lib/
│   └── utils.ts          # Utilidad cn() para clases condicionales
│
└── types/
    └── index.ts          # Tipos compartidos
```

## Secciones actuales

1. **Hero** — Headline grande, fondo tipo grilla, CTA principal
2. **Proyectos** — Grid de 3 columnas con filtros por categoría (Todos, Web, Branding, Redes, Papelería)
3. **Servicios** — 7 servicios en cards con íconos
4. **Sobre mí** — Placeholder de imagen, bio, skills y tools
5. **Contacto** — Formulario visual con nombre, email y mensaje

## Pendiente para etapa 2

- [ ] Cargar imágenes reales de proyectos
- [ ] Reemplazar placeholder de foto personal
- [ ] Agregar fuentes tipográficas personalizadas
- [ ] Diseñar logo definitivo
- [ ] Refinar diseño visual con referencias
- [ ] Conectar formulario de contacto (backend)
- [ ] Animaciones más complejas con Framer Motion
- [ ] Mejorar menú hamburguesa con animaciones
- [ ] Agregar secciones adicionales si corresponde
- [ ] SEO completo (Open Graph, meta tags)
- [ ] Accesibilidad profunda
