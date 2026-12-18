import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/providers/SmoothScroll";
import FirstVisitLoader from "@/components/FirstVisitLoader";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "ATRIBS",
  description: "Connect. Collaborate. Celebrate.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body
        className="bg-black text-white antialiased selection:bg-neutral-800 selection:text-white"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        <FirstVisitLoader />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
