import Image from "next/image";
import HoverLink from "./components/HoverLink";

const HOMEPAGE_WORKS = [
  {
    id: "get-genie",
    href: "/case-study/get-genie",
    preset: "ai",
    title: "GetGenie AI",
    description:
      "Designed and Built WordPress Gutenberg-based AI writing assistant.",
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
    title: "Writer - Canvas & Markdown Workspace",
    description:
      "Creator and Lead maintainer of a Developer tool that is a thinking environment designed for deep work.",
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
    title: "FujiFilm Diosynth Laboratory Dashboard",
    description:
      "Redesigned a multi-tiered, data-intensive dashboard for biotech laboratories.",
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
    title: "InsideMaps Capture",
    description:
      "Redesigned an iOS app transforming room photography into interactive 3D tours.",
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
    title: "MatchTrack",
    description:
      "Built a React Native mobile SaaS for tennis academies in Denmark.",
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
    title: "The Office Outlet",
    description:
      "Designed and Built an Interactive workstation space planning and e-commerce web application for the UAE market.",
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
    title: "InsideMaps Platform Redesign",
    description:
      "Re-architecting the web presence and user onboarding flow for a legacy 3D spatial platform.",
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
    title: "Interaction Design & Branding & Illustration",
    description:
      "A collection of micro-interactions, Illustration and Some branding work.",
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
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/8 dark:ring-white/10">
        <Image
          alt={img.alt}
          src={img.src}
          width={img.width}
          height={img.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 639px) 100vw, (max-width: 1440px) 45vw, 580px"
          className={`block h-full w-full object-cover ${
            img.objectPosition || "object-center"
          } transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none`}
        />
      </div>
    );
  }

  const [backImg, frontImg] = work.images;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/8 dark:ring-white/10">
      <div
        className="absolute top-[6%] right-[4%] w-[62%] overflow-hidden bg-white dark:bg-neutral-950 shadow-sm ring-1 ring-black/10 dark:ring-white/15 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
        style={{ aspectRatio: `${backImg.width} / ${backImg.height}` }}
      >
        <Image
          alt={backImg.alt}
          src={backImg.src}
          width={backImg.width}
          height={backImg.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 639px) 62vw, 360px"
          className="block h-full w-full object-cover"
        />
      </div>
      <div
        className="absolute bottom-[6%] left-[4%] z-10 w-[62%] overflow-hidden bg-white dark:bg-neutral-950 shadow-md ring-1 ring-black/10 dark:ring-white/15 transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none"
        style={{ aspectRatio: `${frontImg.width} / ${frontImg.height}` }}
      >
        <Image
          alt={frontImg.alt}
          src={frontImg.src}
          width={frontImg.width}
          height={frontImg.height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 639px) 62vw, 360px"
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="tracking-tight md:px-2 md:py-1 px-0 py-1 bg-transparent text-black dark:text-white min-h-screen flex flex-col">
      <div className="bg-transparent text-lg dark:text-white flex-1 w-full">
        <div className="px-7 md:pr-44 lg:pr-48 xl:pr-52 max-w-[1440px] w-full pb-20 md:pb-24 leading-relaxed">
          {/* Hero / Intro */}
          <header className="max-w-prose mb-12 md:mb-16">
            <h1 className="font-serif font-extrabold text-6xl sm:text-7xl md:text-8xl mt-0 mb-6 text-black dark:text-white tracking-tight">
              <HoverLink
                href="/about"
                preset="about"
                className="inline-block [text-decoration:none] hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
              >
                Emran Hossain
              </HoverLink>
            </h1>
            <p className="leading-relaxed opacity-90">
              I <strong className="font-serif">Design </strong> and{" "}
              <strong className="font-serif">Build</strong> Softwares. My work
              is much like a hand-made bag, made with{" "}
              <strong className="font-serif">care</strong>, shaped by{" "}
              <strong className="font-serif">experience</strong>, built to{" "}
              <strong className="font-serif">fit</strong> and refined through
              persistent iteration to meet the highest standards.
            </p>
          </header>

          {/* Selected Works 2x2 Grid */}
          <section aria-label="Selected Works">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 md:gap-x-8 lg:gap-x-10 gap-y-12 md:gap-y-14">
              {HOMEPAGE_WORKS.map((work, index) => {
                const isFirstRow = index < 2;
                return (
                  <article key={work.id} className="group flex flex-col min-w-0">
                    <HoverLink
                      preset={work.preset}
                      href={work.href}
                      aria-label={`View ${work.title}`}
                      className="block [text-decoration:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
                    >
                      <WorkMedia work={work} priority={isFirstRow} />
                    </HoverLink>

                    <div className="mt-3.5 text-base md:text-[17px] leading-relaxed">
                      <HoverLink
                        preset={work.preset}
                        className="text-black hover:underline group-hover:decoration-red-500 dark:text-white dark:hover:text-gray-300"
                        href={work.href}
                      >
                        <span className="font-medium">{work.title}</span>
                      </HoverLink>
                      {" — "}
                      <span className="text-neutral-700 dark:text-neutral-300">
                        {work.description}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
