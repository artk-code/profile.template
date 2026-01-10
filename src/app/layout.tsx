import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { BrandConfig } from '../../brand.config';
import { ThemeProvider } from '@/components/theme-provider';

// Type helper for optional brand config fields
const config = BrandConfig as {
  core: {
    name: string;
    initials?: string;
    tagline?: string;
    description?: string;
    social?: {
      x?: string;
      threads?: string;
      linkedin?: string;
      mastodon?: string;
      github?: string;
      twitter?: string;
    };
    contact?: { email?: string };
  };
  features?: {
    blog?: boolean;
    projects?: boolean;
    about?: boolean;
    contact?: boolean;
    profilePhoto?: boolean;
  };
};

const features = config.features ?? {
  blog: true,
  projects: true,
  about: true,
  contact: true,
  profilePhoto: true,
};

export const metadata: Metadata = {
  title: {
    default: config.core.name,
    template: `%s | ${config.core.name}`,
  },
  description: config.core.tagline ?? config.core.description,
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const saved = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (saved === 'dark' || (!saved && prefersDark) || (saved === 'system' && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen">
        <ThemeProvider>
          {/* Header */}
          <header className="sticky top-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-sm border-b border-[var(--color-border)]">
            <div className="max-w-5xl mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <a href="#top" className="flex items-center gap-2 group">
                    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-button)] text-white font-bold text-lg group-hover:bg-[var(--color-link-hover)] transition-colors">
                      {config.core.initials ?? config.core.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                    <span className="text-xl font-bold text-[var(--color-text)] hidden sm:inline">
                      {config.core.name}
                    </span>
                  </a>
                  <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-bg-alt)] border border-[var(--color-border)]">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <span className="text-sm text-[var(--color-text-muted)]">Open to new opportunities</span>
                  </div>
                </div>
                <nav className="flex items-center gap-4 sm:gap-6">
                  {features.about && (
                    <a href="#about" className="text-lg font-bold text-white hover:text-[var(--color-link-hover)] transition-colors">
                      About
                    </a>
                  )}
                  {features.projects && (
                    <a href="#projects" className="text-lg font-bold text-white hover:text-[var(--color-link-hover)] transition-colors">
                      Projects
                    </a>
                  )}
                  {features.blog && (
                    <a href="#blog" className="text-lg font-bold text-white hover:text-[var(--color-link-hover)] transition-colors">
                      Blog
                    </a>
                  )}
                  {features.contact && (
                    <a href="#contact" className="text-lg font-bold text-white hover:text-[var(--color-link-hover)] transition-colors">
                      Contact
                    </a>
                  )}
                </nav>
              </div>
            </div>
          </header>

          <main className="max-w-5xl mx-auto px-4 pt-2 pb-12">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-[var(--color-border)] py-8 mt-12">
            <div className="max-w-5xl mx-auto px-4 text-center text-[var(--color-text-muted)]">
              <p className="text-sm">
                &copy; {new Date().getFullYear()} {config.core.name}. All rights reserved.
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
