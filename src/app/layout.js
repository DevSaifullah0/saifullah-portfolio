import { Big_Shoulders, Barlow } from "next/font/google";
import "./globals.css";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// Painted scoreboard lettering for headlines and numerals.
const display = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

// A sturdy, DIN-like sans for reading.
const body = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});



const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const viewport = {
  themeColor: "#0b1220",
};

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Saifullah | React Native Full Stack Developer",
    template: "%s | Saifullah",
  },

  description:
    "Portfolio of Saifullah, a React Native Full Stack Developer focused on building modern, responsive and user-friendly mobile applications, from the React Native interface to the backend and database.",

  keywords: [
    "Saifullah",
    "React Native Full Stack Developer",
    "React Native Developer",
    "Mobile App Developer",
    "Full Stack Developer",
    "Supabase",
    "PostgreSQL",
    "JavaScript Developer",
    "React Native CLI",
    "NativeWind",
    "React Navigation",
    "REST API Integration",
    "Mobile UI Developer",
    "Portfolio",
  ],

  authors: [
    {
      name: "Saifullah",
    },
  ],

  openGraph: {
    title: "Saifullah | React Native Full Stack Developer",

    description:
      "React Native Full Stack Developer portfolio showcasing modern mobile applications built end to end, from responsive interfaces to backend services and databases.",

    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    // The font variables live on <html> so the theme's --font-* tokens resolve.
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded-md bg-live px-4 py-2 font-semibold text-plate focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>

        <Navbar />

        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
