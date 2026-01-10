# Profile Template

A personal website and blog template built with Next.js 16, React 19, Tailwind CSS, and MDX.

## Quick Start

```bash
git clone https://github.com/artk-code/profile.template.git
cd profile.template
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Tech Stack

- **Next.js 16** - Server-side rendering and static generation
- **React 19** - UI components
- **Tailwind CSS** - Utility-first styling
- **MDX** - Markdown with JSX for blog posts
- **TypeScript** - Type safety throughout

## Configuration

### Brand Settings (`brand.config.ts`)

The main configuration file for personalizing the site:

```typescript
export const BrandConfig = {
  core: {
    name: "Your Name Here",        // Displayed in header and hero
    initials: "YN",                // Logo badge (2-3 chars)
    tagline: "Your Role",          // Shown below name
    social: {
      x: "https://x.com/handle",
      github: "https://github.com/username",
      linkedin: "https://linkedin.com/in/profile",
      // Remove any you don't use
    }
  },
  portfolio: {
    profilePhoto: "/profile.svg",  // Replace in public/
    bio: "Your bio here",
    location: "City, Country",
    availability: "Open to opportunities"
  },
  features: {
    blog: true,       // Toggle site sections
    projects: true,
    about: true,
    contact: true,
    profilePhoto: true
  }
}
```

### Colors (`tailwind.config.ts`)

Edit the `brandColors` object at the top of the file:

```typescript
const brandColors = {
  background: "#1A1A1A",    // Page background
  primaryText: "#F0F0F0",   // Headings
  link: "#004D61",          // Link color
  linkHover: "#822659",     // Link hover
  button: "#004D61",        // Button color
  // ...
}
```

## Blog Posts

Add `.mdx` files to `content/posts/` with frontmatter:

```markdown
---
title: "Post Title"
date: "2024-01-15"
excerpt: "Short description for the blog list"
category: "Category Name"
---

Post content here...
```

Posts are automatically sorted by date and display reading time.

## Project Structure

```
├── brand.config.ts      # Site configuration
├── tailwind.config.ts   # Colors and theme
├── content/
│   └── posts/           # Blog post MDX files
├── public/
│   └── profile.svg      # Profile photo
└── src/
    ├── app/             # Next.js app router pages
    ├── components/      # React components
    └── lib/             # Utilities (posts.ts, colors.ts)
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with Turbopack |
| `pnpm build` | Production build |
| `pnpm start` | Run production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript checks |

## License

MIT
