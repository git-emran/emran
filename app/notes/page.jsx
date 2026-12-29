import HoverLink from "../components/HoverLink";

export const metadata = {
  title: "Emran Hossain — Notes",
  description: "Notes, reflections, and design engineering thoughts by Emran Hossain",
};

const notes = [
  {
    slug: "design-engineering-sweet-spot",
    date: "March 2025",
    title: "The sweet spot between Figma craft and production code",
    excerpt:
      "Why the highest leverage designers in product teams are the ones who can write the components they conceive, debug state hydration, and sweat the 16ms frame budget.",
    href: "https://my-blog-omega-ashy.vercel.app/",
    isExternal: true,
    preset: "writer",
  },
  {
    slug: "decoupling-state-in-complex-editors",
    date: "November 2024",
    title: "Decoupling React state in rich editor ecosystems",
    excerpt:
      "Lessons learned while building GetGenie for WordPress Gutenberg: how keeping the UI state isolated from the persistent document model eliminated validation crashes and kept typing lag at zero.",
    href: "/case-study/get-genie",
    isExternal: false,
    preset: "ai",
  },
  {
    slug: "thick-data-ux-for-specialized-tools",
    date: "July 2024",
    title: "Thick Data UX: designing for scientists and complex laboratories",
    excerpt:
      "When standard quantitative dashboards fail, qualitative deep-dives with lab scientists reveal that clarity comes from reducing task nesting rather than cramming more charts into view.",
    href: "/case-study/fujifilm-dashboard",
    isExternal: false,
    preset: "biotech",
  },
  {
    slug: "tactile-interactions-spatial-era",
    date: "February 2024",
    title: "Tactile micro-interactions for the spatial computing era",
    excerpt:
      "Notes on prototyping gesture physics, subtle magnetic snaps, and spatial depth cues across VisionOS and iPadOS.",
    href: "/interaction-archive",
    isExternal: false,
    preset: "spatial",
  },
];

export default function NotesPage() {
  return (
    <main className="bg-[#f8f9fb] dark:bg-black text-neutral-900 dark:text-white flex-1">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 pt-12 pb-20 md:pt-16 md:pb-28 leading-relaxed">
        <header className="relative pb-10 md:pb-12 border-b border-neutral-200/80 dark:border-neutral-800 mb-10 md:mb-12">
          <span
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-1 w-2 h-2 rounded-full bg-blue-500/70 dark:bg-blue-400/70"
          />
          <div className="text-[11px] uppercase tracking-[0.08em] text-blue-600 dark:text-blue-400 font-medium mb-3">
            Writing &amp; Reflections
          </div>
          <h1 className="font-serif font-normal text-4xl sm:text-[42px] md:text-[48px] tracking-[-0.02em] leading-[1.14] text-neutral-900 dark:text-white">
            Notes on{" "}
            <span className="italic underline decoration-blue-600 dark:decoration-blue-400 decoration-2 underline-offset-[5px]">
              design + engineering
            </span>
            .
          </h1>
        </header>

        <div className="divide-y divide-neutral-200/80 dark:divide-neutral-800 max-w-4xl">
          {notes.map((note) => (
            <article key={note.slug} className="py-8 first:pt-0">
              <HoverLink
                href={note.href}
                preset={note.preset}
                target={note.isExternal ? "_blank" : undefined}
                rel={note.isExternal ? "noopener noreferrer" : undefined}
                className="group no-underline hover:no-underline grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-x-8 items-baseline"
              >
                <div className="md:col-span-3 text-[11px] uppercase tracking-[0.08em] font-medium text-neutral-400 dark:text-neutral-500">
                  {note.date}
                </div>
                <div className="md:col-span-9">
                  <h2 className="font-serif font-normal text-2xl text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                    {note.title}
                  </h2>
                  <p className="text-[15.5px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {note.excerpt}
                  </p>
                </div>
              </HoverLink>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
