import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptAB — A/B Test AI Prompts with Automated Metrics',
  description: 'Compare prompt versions side-by-side with automated quality scoring, cost tracking, and statistical significance testing.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9dd4b247-d1fe-421e-80c9-532c2bd42389"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
