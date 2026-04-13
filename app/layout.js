import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: {
    default: "n-Tier Technology Group",
    template: "%s — n-Tier Technology Group",
  },
  description: "Independent expertise. Real-world outcomes. n-Tier is a collaborative practice delivering technology and research solutions across healthcare, life sciences, and data/AI.",
  metadataBase: new URL("https://www.ntiertechnology.com"),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans min-h-screen bg-cream-50 text-cream-800 selection:bg-accent/20">
        {children}
      </body>
    </html>
  );
}
