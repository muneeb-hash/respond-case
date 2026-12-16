import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SetupProvider } from "@/lib/setup-store"
import { cn } from "@/lib/utils"

// The opsz axis gives headings Inter's display cut automatically.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-ui" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata = {
  title: "respond.io, redesigned: guided channel setup",
  description: "Design concept: a clearer first-run and channel connection flow.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body>
        <ThemeProvider>
          <SetupProvider>{children}</SetupProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
