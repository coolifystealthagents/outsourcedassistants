import './globals.css';
import './refresh.css';
import type { Metadata } from 'next';


import "./site-chrome-fixes.css";

const siteUrl = 'https://outsourcedassistants.com';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Outsourced Assistants for Accountable Operations', template: '%s | Outsourced Assistants' },
  description: 'Plan outsourced assistant roles around clear scope, controlled access, documented handoffs, and measurable review.',
  applicationName: 'Outsourced Assistants',
  authors: [{ name: 'Outsourced Assistants' }], creator: 'Outsourced Assistants', publisher: 'Outsourced Assistants',
  alternates: { canonical: siteUrl },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo.svg', type: 'image/svg+xml' }], apple: '/logo.svg' },
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Outsourced Assistants', url: siteUrl, title: 'Outsourced Assistants for Accountable Operations', description: 'Plan outsourced assistant roles around clear scope, controlled access, documented handoffs, and measurable review.', images: [{ url: '/brand/stealth-agents-team-bacolod.jpg', width: 1906, height: 1080, alt: 'Official Stealth Agents team in Bacolod' }] },
  twitter: { card: 'summary_large_image', title: 'Outsourced Assistants for Accountable Operations', description: 'Plan outsourced assistant roles around clear scope, controlled access, documented handoffs, and measurable review.', images: ['/brand/stealth-agents-team-bacolod.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" ><body>{children}        <script
          id="acr-tracker-config"
          dangerouslySetInnerHTML={{
            __html: `window.ACR_TRACKER_CONFIG = { siteId: 'outsourced-assistants', endpoint: '/ingest/track', debug: false };`,
          }}
        />
        <script
          id="acr-central-tracker"
          src="https://acrtracking.stealthagents.us/v1/tracker.js"
          async
        />
        <script defer data-website-id="dc_lomhbdtxw9hnfj" data-domain="outsourcedassistants.com" src="https://databull.stealthagents.us/js/script.js"></script>
<PostCoverAssets /></body></html>; }

import PostCoverAssets from "./PostCoverAssets";
