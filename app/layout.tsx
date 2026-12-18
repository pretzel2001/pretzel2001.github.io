import "@/app/globals.css";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { LocalThemeProvider } from "@/components/theme-provider";
import { profile, SITE_URL, socials } from "@/components/constants/data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Anannya Preeta is a full-stack engineer and interface designer building enterprise web applications with .NET, ASP.NET Core, React and TypeScript — plus developer tooling in Rust. Open to full-stack roles.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "Anannya Preeta",
    "Full-Stack Engineer",
    "Software Engineer",
    ".NET Developer",
    "ASP.NET Core",
    "React Developer",
    "UI/UX Designer",
    "TypeScript",
    "Rust",
    "Portfolio",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/preetafavicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    apple: "/preetafavicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf5ea" },
    { media: "(prefers-color-scheme: dark)", color: "#14110f" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  knowsAbout: [
    "Full-Stack Development",
    "ASP.NET Core",
    "C#",
    "React",
    "TypeScript",
    "SQL Server",
    "UI/UX Design",
    "Rust",
    "Docker",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Independent University, Bangladesh",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100000] focus:rounded-lg focus:bg-[var(--hero-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--hero-on-accent)]"
        >
          Skip to content
        </a>
        <LocalThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </LocalThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
