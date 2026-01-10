# Content Update Guide

Quick reference for updating your portfolio site content.

## Brand Configuration

Edit `brand.config.ts` to change:

```typescript
export const BrandConfig = {
  core: {
    name: "Your Name",              // Site title & header
    tagline: "Your Tagline",        // Shown on homepage
    colors: {
      primary: "#3b82f6",           // Main accent color (hex)
      secondary: "#64748b",         // Secondary color
      accent: "#35eda7"             // Highlight color
    }
  },
  portfolio: {
    profilePhoto: "/profile-placeholder.svg",  // Path to profile image
    bio: "Your bio text here.",                // Short description
    location: "City, State",                   // Your location
    availability: "Open to opportunities"      // Status message
  },
  features: {
    blog: true,        // Enable/disable blog section
    projects: true,    // Enable/disable projects section
    about: true,       // Enable/disable about page
    contact: true,     // Enable/disable contact page
    profilePhoto: true // Show/hide profile photo
  }
};
```

## Adding Blog Posts

1. Create a new `.mdx` file in `content/posts/`
2. Add frontmatter at the top:

```mdx
---
title: "Your Post Title"
date: "2025-01-08"
excerpt: "A brief description of your post."
---

Your markdown content here...
```

3. The post will automatically appear on the blog page

## Updating Profile Photo

1. Replace `/public/profile-placeholder.svg` with your image
2. Or add a new image to `/public/` (e.g., `/public/profile.jpg`)
3. Update `brand.config.ts`:
   ```typescript
   portfolio: {
     profilePhoto: "/profile.jpg",  // Your new image path
   }
   ```

## Adding Projects

Edit `brand.config.ts` to add a projects array:

```typescript
portfolio: {
  // ... other fields
  projects: [
    {
      id: "project-1",
      name: "Project Name",
      description: "What it does",
      url: "https://live-demo.com",      // Optional
      github: "https://github.com/...",  // Optional
      image: "/projects/screenshot.png", // Optional
      tags: ["React", "TypeScript"]      // Optional
    }
  ]
}
```

## Updating Page Content

| Page | File Location |
|------|---------------|
| Homepage | `src/app/page.tsx` |
| About | `src/app/about/page.tsx` |
| Projects | `src/app/projects/page.tsx` |
| Contact | `src/app/contact/page.tsx` |
| Blog | `src/app/blog/page.tsx` |
| Layout/Header/Footer | `src/app/layout.tsx` |

## Updating Styles

- **Global CSS**: `src/app/globals.css`
- **Tailwind Config**: `tailwind.config.ts`
- **Primary color class**: Uses `primary-600`, `primary-700`, etc.

## Favicon & Logo

- **Favicon**: Replace `/public/icon.svg`
- **Header logo**: Edit the "initials" field in `brand.config.ts` (or it auto-generates from your name)

## Social Links

Add to `brand.config.ts`:

```typescript
core: {
  // ... other fields
  social: {
    twitter: "https://twitter.com/yourhandle",
    github: "https://github.com/yourhandle",
    linkedin: "https://linkedin.com/in/yourhandle"
  }
}
```

## Contact Form Setup

The contact form uses **Cloudflare Turnstile** (captcha) and **Resend** (email delivery).

### 1. Set Up Cloudflare Turnstile

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/?to=/:account/turnstile)
2. Click "Add Site" and create a new Turnstile widget
3. Copy the **Site Key** and **Secret Key**
4. Add to `.env.local`:
   ```
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAA...
   TURNSTILE_SECRET_KEY=0x4AAAAAAA...
   ```

### 2. Set Up Resend (Email Service)

1. Create account at [resend.com](https://resend.com)
2. Add and verify your domain
3. Get your API key from [API Keys](https://resend.com/api-keys)
4. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxx
   CONTACT_EMAIL=your@email.com
   ```

### 3. Test the Form

Without the API keys configured, form submissions are logged to the console. Once configured, emails are sent to `CONTACT_EMAIL`.

## Running Locally

```bash
pnpm dev      # Start dev server at http://localhost:3000
pnpm build    # Build for production
pnpm start    # Run production build
```

## File Structure

```
portfolio-template/
├── brand.config.ts      # Main configuration
├── public/              # Static assets (images, favicon)
│   ├── icon.svg         # Favicon
│   └── profile-placeholder.svg
├── content/posts/       # Blog posts (MDX)
├── src/
│   ├── app/             # Pages and layouts
│   └── lib/             # Utilities
└── UPDATES.md           # This file
```
