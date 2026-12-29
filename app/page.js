import Image from "next/image";
import HoverLink from "./components/HoverLink";

const EXPERIENCE_NOW = [
  { company: "Tiblo Digital", role: "Product Design Lead" },
];

const EXPERIENCE_PREVIOUSLY = [
  { company: "The Total Office", role: "Product Design Lead" },
  { company: "MarketTime", role: "Lead UX/UI Designer" },
  { company: "InsideMaps", role: "Sr Product Designer" },
  { company: "Genex Infosys", role: "Sr UI/UX Designer" },
];

const HOMEPAGE_WORKS = [
  {
    id: "get-genie",
    href: "/case-study/get-genie",
    preset: "ai",
    title: "WordPress Gutenberg-based AI writing assistant",
    meta: "GetGenie AI • Shipped",
    images: [
      {
        src: "/assets/projects/get_genie1.webp",
        alt: "GetGenie AI",
        width: 1354,
        height: 758,
        objectPosition: "object-center",
      },
    ],
  },
  {
    id: "writer-app",
    href: "/case-study/writer-app",
    preset: "writer",
    title: "Canvas & Markdown thinking environment for deep work",
    meta: "Writer • Open Source",
    images: [
      {
        src: "/assets/projects/emran_project_writer.webp",
        alt: "Writer Workspace",
        width: 2876,
        height: 2078,
        objectPosition: "object-top",
      },
    ],
  },
  {
    id: "fujifilm-dashboard",
    href: "/case-study/fujifilm-dashboard",
    preset: "biotech",
    title: "Multi-tiered, data-intensive dashboard for biotech laboratories",
    meta: "FujiFilm Diosynth • Redesign",
    images: [
      {
        src: "/assets/projects/before-fuji.webp",
        alt: "FujiFilm Dashboard Before",
        width: 1400,
        height: 708,
      },
      {
        src: "/assets/projects/after-fuji.webp",
        alt: "FujiFilm Dashboard After",
        width: 1400,
        height: 708,
      },
    ],
  },
  {
    id: "insidemaps-capture",
    href: "/case-study/insidemaps-capture",
    preset: "spatial",
    title: "iOS app transforming room photography into interactive 3D tours",
    meta: "InsideMaps Capture • Shipped",
    images: [
      {
        src: "/assets/projects/im-2.webp",
        alt: "InsideMaps Capture",
        width: 1148,
        height: 936,
        objectPosition: "object-center",
      },
    ],
  },
  {
    id: "match-track",
    href: "/case-study/match-track",
    preset: "tennis",
    title: "React Native mobile SaaS for tennis academies in Denmark",
    meta: "MatchTrack • Shipped",
    images: [
      {
        src: "/assets/projects/mt-5.webp",
        alt: "MatchTrack User Flows",
        width: 1400,
        height: 794,
      },
      {
        src: "/assets/projects/mt-7.webp",
        alt: "MatchTrack Navigation",
        width: 1400,
        height: 751,
      },
    ],
  },
  {
    id: "office-outlet",
    href: "/case-study/office-outlet",
    preset: "office",
    title: "Interactive workstation space planning and e-commerce platform",
    meta: "The Office Outlet • Shipped 2024",
    images: [
      {
        src: "/assets/projects/office1.webp",
        alt: "The Office Outlet",
        width: 2890,
        height: 1666,
        objectPosition: "object-top",
      },
    ],
  },
  {
    id: "insidemaps-redesign",
    href: "/case-study/insidemaps-redesign",
    preset: "redesign",
    title: "Web presence and onboarding overhaul for a 3D spatial platform",
    meta: "InsideMaps • Platform Redesign",
    images: [
      {
        src: "/assets/projects/redesign1.webp",
        alt: "InsideMaps UX & Platform Redesign",
        width: 1081,
        height: 653,
        objectPosition: "object-center",
      },
    ],
  },
  {
    id: "interaction-archive",
    href: "/interaction-archive",
    preset: "interaction",
    title: "Micro-interactions, branding, and visual explorations",
    meta: "Interaction Archive • Collection",
    images: [
      {
        src: "/assets/projects/visionos1.webp",
        alt: "VisionOS Gestures",
        width: 600,
        height: 352,
      },
      {
        src: "/assets/projects/ipados2.webp",
        alt: "iPadOS Dock Animation",
        width: 463,
        height: 227,
      },
    ],
  },
];

function WorkMedia({ work, priority }) {
  if (work.images.length === 1) {
    const [img] = work.images;
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10">
        <Image
          alt={img.alt}
          src={img.src}
          width={img.width}
          height={img.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 767px) 100vw, (max-width: 1360px) 46vw, 620px"
          className={`block h-full w-full object-cover ${
            img.objectPosition || "object-center"
          } transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none`}
        />
      </div>
    );
  }

  const [backImg, frontImg] = work.images;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eef0f4] dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10">
      <div
        className="absolute top-[7%] right-[5%] w-[60%] overflow-hidden bg-white dark:bg-neutral-950 shadow-sm ring-1 ring-black/8 dark:ring-white/15 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
        style={{ aspectRatio: `${backImg.width} / ${backImg.height}` }}
      >
        <Image
          alt={backImg.alt}
          src={backImg.src}
          width={backImg.width}
          height={backImg.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 767px) 60vw, 380px"
          className="block h-full w-full object-cover"
        />
      </div>
      <div
        className="absolute bottom-[7%] left-[5%] z-10 w-[60%] overflow-hidden bg-white dark:bg-neutral-950 shadow-md ring-1 ring-black/8 dark:ring-white/15 transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
        style={{ aspectRatio: `${frontImg.width} / ${frontImg.height}` }}
      >
        <Image
          alt={frontImg.alt}
          src={frontImg.src}
          width={frontImg.width}
          height={frontImg.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 767px) 60vw, 380px"
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-[#f8f9fb] dark:bg-black text-neutral-900 dark:text-white flex-1">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 md:px-12 pt-12 pb-20 md:pt-16 md:pb-28">
        {/* Hero / Intro */}
        <header className="relative grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start mb-14 md:mb-20">
          {/* Subtle top-right accent dot */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-1 w-2 h-2 rounded-full bg-blue-500/70 dark:bg-blue-400/70"
          />

          {/* Left Column: Editorial Headline + Subtext */}
          <div className="lg:col-span-6">
            <h1 className="font-serif font-normal text-4xl sm:text-[42px] md:text-[46px] leading-[1.14] tracking-[-0.02em] text-neutral-900 dark:text-white max-w-lg">
              I&apos;m Emran and I bring ideas to life with{" "}
              <HoverLink
                href="/about"
                preset="about"
                className="italic underline decoration-blue-600 dark:decoration-blue-400 decoration-2 underline-offset-[5px] hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                design + code
              </HoverLink>
              .
            </h1>
            <p className="mt-5 text-[14px] leading-relaxed text-neutral-500 dark:text-neutral-400 max-w-md">
              Currently leading product design at Tiblo Digital in Copenhagen,
              crafting fast, intuitive software from pixel-perfect interfaces to
              production code.
            </p>
          </div>

          {/* Right Column: Now / Previously Experience Table */}
          <div className="lg:col-span-5 lg:col-start-7">
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium mb-2.5">
                Now
              </h2>
              <div className="space-y-1.5">
                {EXPERIENCE_NOW.map((item) => (
                  <div
                    key={item.company}
                    className="grid grid-cols-2 gap-4 text-[13.5px] leading-snug"
                  >
                    <span className="text-neutral-900 dark:text-neutral-100">
                      {item.company}
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium mb-2.5">
                Previously
              </h2>
              <div className="space-y-1.5">
                {EXPERIENCE_PREVIOUSLY.map((item) => (
                  <div
                    key={item.company}
                    className="grid grid-cols-2 gap-4 text-[13.5px] leading-snug"
                  >
                    <span className="text-neutral-900 dark:text-neutral-100">
                      {item.company}
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Selected Works 2-Column Grid */}
        <section aria-label="Selected Works">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-12 md:gap-y-14">
            {HOMEPAGE_WORKS.map((work, index) => {
              const isFirstRow = index < 2;
              return (
                <article key={work.id} className="group flex flex-col min-w-0">
                  <HoverLink
                    preset={work.preset}
                    href={work.href}
                    aria-label={`View ${work.title}`}
                    className="block no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                  >
                    <WorkMedia work={work} priority={isFirstRow} />
                    <div className="mt-3.5">
                      <h3 className="text-[15.5px] font-medium text-neutral-900 dark:text-neutral-100 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {work.title}
                      </h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.06em] text-neutral-400 dark:text-neutral-500 font-medium">
                        {work.meta}
                      </p>
                    </div>
                  </HoverLink>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
