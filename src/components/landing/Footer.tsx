import Image from "next/image";
import Link from "next/link";

type FooterLink = { label: string; href: string };

const SLACK_CHANNEL_URL = "https://hackclub.slack.com/archives/C091ZRTMF16";

const columns: { id: string; title: string; links: FooterLink[] }[] = [
  {
    id: "footer-hack-club",
    title: "Hack Club",
    links: [
      { label: "Philosophy", href: "https://hackclub.com/philosophy" },
      { label: "Our Team & Board", href: "https://hackclub.com/team" },
      { label: "Branding", href: "https://hackclub.com/brand" },
      { label: "Donate", href: "https://hackclub.com/philanthropy" },
    ],
  },
  {
    id: "footer-resources",
    title: "Resources",
    links: [
      { label: "Community Events", href: "https://events.hackclub.com/" },
      { label: "Toolbox", href: "https://toolbox.hackclub.com/" },
      { label: "Fulfillment Bounty", href: "https://forms.hackclub.com/bounty" },
      { label: "Terms and Conditions", href: "https://hackclub.com/privacy-and-terms" },
    ],
  },
  {
    id: "footer-carnival",
    title: "Carnival",
    links: [
      { label: "How it works", href: "/#about" },
      { label: "FAQ", href: "/#faq" },
      { label: "Editors & apps", href: "/editors" },
      { label: "Dashboard", href: "/explore" },
      { label: "Slack channel", href: SLACK_CHANNEL_URL },
    ],
  },
];

const linkClassName =
  "underline-offset-4 transition-colors hover:text-[#5b1f0a] hover:underline hover:decoration-[#e08609] hover:decoration-wavy";

function FooterNavLink({ label, href }: FooterLink) {
  const isExternal = href.startsWith("http");
  return (
    <Link
      href={href}
      className={linkClassName}
      {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-5xl px-4 pb-14 sm:px-6">
      <div className="text-center">
        <Image src="/tent.png" alt="" width={674} height={440} className="mx-auto h-auto w-28" />
        <p className="mt-4 text-lg font-bold">See you on the midway.</p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t-2 border-dashed border-[#74210a]/25 pt-10 sm:grid-cols-3 sm:gap-8 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <p className="text-base font-bold">A project from Hack Club built by Josias</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#6d3510] [text-wrap:pretty]">
            Hack Club is a 501(c)(3) nonprofit and network of 60k+ technical high schoolers. We
            believe you learn best by building so we&apos;re creating community and providing grants
            so you can make awesome projects. In the past few years, we&apos;ve partnered with
            GitHub to run Summer of Making, hosted the world&apos;s longest hackathon on land, and
            ran Canada&apos;s largest high school hackathon.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.id} aria-labelledby={column.id}>
            <h2 id={column.id} className="text-base font-bold">
              {column.title}
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-[#6d3510]">
              {column.links.map((link) => (
                <li key={link.label}>
                  <FooterNavLink {...link} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <p className="mt-12 text-center text-xs font-semibold text-[#8f4a18]">
        © 2026 The Carnival, a Hack Club thing — drawn with markers, built with love.
      </p>
    </footer>
  );
}
