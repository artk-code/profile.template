import Image from 'next/image';
import { BrandConfig } from '../../brand.config';
import { getAllPosts } from '@/lib/posts';
import { ContactForm } from './contact/contact-form';
import { BlogSection } from '@/components/blog-section';

// Type helper for optional brand config fields
const config = BrandConfig as {
  core: {
    name: string;
    tagline?: string;
    description?: string;
    social?: {
      x?: string;
      threads?: string;
      linkedin?: string;
      mastodon?: string;
      github?: string;
    };
    contact?: { email?: string };
  };
  portfolio?: {
    profilePhoto?: string;
    bio?: string;
    location?: string;
    availability?: string;
    skills?: string[];
    projects?: Array<{
      id: string;
      name: string;
      description: string;
      url?: string;
      github?: string;
      image?: string;
      tags?: string[];
    }>;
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

const portfolio = config.portfolio ?? {};

export default async function HomePage() {
  const posts = features.blog ? await getAllPosts() : [];
  const projects = portfolio.projects ?? [];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section id="top" className="text-center pt-0.5 scroll-mt-20">
        {features.profilePhoto && portfolio.profilePhoto && (
          <div className="mb-8">
            <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden">
              <Image
                src={portfolio.profilePhoto}
                alt={config.core.name}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-text)] mb-4">
          {config.core.name}
        </h1>
        {portfolio.location && (
          <p className="flex items-center justify-center gap-2 text-lg text-[var(--color-text-muted)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {portfolio.location}
          </p>
        )}
      </section>

      {/* About Section */}
      {features.about && (
        <section id="about" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-[var(--color-text)] mb-8 text-center">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-xl text-[var(--color-text-subtle)] text-center mb-4 font-medium">
                {config.core.tagline}
              </p>
              <p className="text-[var(--color-text-muted)] text-center mb-8">
                {portfolio.bio ?? 'Welcome to my portfolio'}
              </p>

              {portfolio.skills && portfolio.skills.length > 0 && (
                <div className="not-prose">
                  <h3 className="text-lg font-semibold text-[var(--color-text-subtle)] mb-4 text-center">
                    Skills & Technologies
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {portfolio.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-full text-[var(--color-text-muted)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {features.projects && (
        <section id="projects" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-[var(--color-text)] mb-4 text-center">
            Projects
          </h2>
          <p className="text-[var(--color-text-muted)] text-center mb-8 max-w-2xl mx-auto">
            A selection of projects I&apos;ve built and contributed to. Each represents a unique challenge and learning experience.
          </p>
          {projects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group surface overflow-hidden hover:border-[var(--color-link)]"
                >
                  {project.image && (
                    <div className="relative h-40 bg-[var(--color-bg-alt)]">
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-[var(--color-text)] group-hover:text-[var(--color-link-hover)] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1 line-clamp-2">
                      {project.description}
                    </p>
                    {project.tags && project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-[var(--color-bg-alt)] rounded text-[var(--color-text-subtle)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-4 mt-4">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[var(--color-link)] hover:text-[var(--color-link-hover)] hover:underline transition-colors"
                        >
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[var(--color-link)] hover:text-[var(--color-link-hover)] hover:underline transition-colors"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 surface-alt">
              <p className="text-[var(--color-text-muted)]">
                No projects yet. Add projects to your brand.config.ts file.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Blog Section */}
      {features.blog && (
        <section id="blog" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-[var(--color-text)] mb-8 text-center">
            Blog
          </h2>
          <BlogSection posts={posts} />
        </section>
      )}

      {/* Contact Section */}
      {features.contact && (
        <section id="contact" className="scroll-mt-20 py-4 section-alt rounded-2xl px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[var(--color-text)] mb-4">
                Get in Touch
              </h2>
              <p className="text-[var(--color-text-muted)]">
                Have a question or want to work together? I&apos;d love to hear from you.
              </p>
            </div>

            <ContactForm />

            {/* Social Links */}
            <div className="text-center mt-8">
              <p className="text-[var(--color-text-muted)] mb-4">
                Or connect with me on social media:
              </p>
              <div className="flex justify-center gap-4">
                {config.core.social?.x && (
                  <a
                    href={config.core.social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)] transition-colors shadow-sm border border-[var(--color-border)]"
                    title="X (Twitter)"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                )}
                {config.core.social?.threads && (
                  <a
                    href={config.core.social.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)] transition-colors shadow-sm border border-[var(--color-border)]"
                    title="Threads"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.17.408-2.243 1.33-3.023.88-.744 2.121-1.158 3.476-1.155l.034.001c1.627.012 2.886.334 3.96 1.012.028-.467.012-.905-.047-1.31-.238-1.63-1.133-2.753-2.45-3.085-.893-.224-1.807-.185-2.689.117l-.632-1.903c1.229-.42 2.509-.484 3.705-.185 1.959.493 3.378 2.034 3.765 4.088.087.463.132.96.134 1.49 1.063.703 1.876 1.632 2.372 2.768.818 1.878.678 4.386-1.334 6.354C18.196 23.06 15.762 23.972 12.186 24zm-1.492-8.326l-.034-.001c-1.476-.006-2.597.547-2.685 1.972-.053.878.39 1.618 1.184 1.96.588.253 1.3.322 1.984.285 1.022-.055 1.82-.445 2.376-1.158.474-.607.793-1.432.948-2.452-.757-.327-1.693-.596-3.773-.606z" />
                    </svg>
                  </a>
                )}
                {config.core.social?.linkedin && (
                  <a
                    href={config.core.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)] transition-colors shadow-sm border border-[var(--color-border)]"
                    title="LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
                {config.core.social?.mastodon && (
                  <a
                    href={config.core.social.mastodon}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)] transition-colors shadow-sm border border-[var(--color-border)]"
                    title="Mastodon"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561V8.29c0-1.309-.55-1.976-1.67-1.976-1.23 0-1.846.79-1.846 2.35v3.403h-2.546V8.663c0-1.56-.617-2.35-1.848-2.35-1.112 0-1.668.668-1.67 1.977v6.218H4.822V8.102c0-1.31.337-2.35 1.011-3.12.696-.77 1.608-1.164 2.74-1.164 1.311 0 2.302.5 2.962 1.498l.638 1.06.638-1.06c.66-.999 1.65-1.498 2.96-1.498 1.13 0 2.043.395 2.74 1.164.675.77 1.012 1.81 1.012 3.12z" />
                    </svg>
                  </a>
                )}
                {config.core.social?.github && (
                  <a
                    href={config.core.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)] transition-colors shadow-sm border border-[var(--color-border)]"
                    title="GitHub"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
