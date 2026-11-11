import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Shell } from "@/components/Shell";
import { ShopProvider } from "@/components/ShopProvider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-dm",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata = {
  title: {
    default: "Nilaya — A clothing house for India",
    template: "%s — Nilaya",
  },
  description:
    "A quiet edit of tees, shirts and suits for men and women, from ₹200 to ₹9,500, delivered across India.",
};

const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-edition="nilaya"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ShopProvider>
          <Shell>{children}</Shell>
        </ShopProvider>
      </body>
    </html>
  );
}
