import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "It's Salsa Movement | Salsa Dance School Roma",
  description:
    "It's Salsa Movement — a premier salsa dance school in Roma. Classes in Cuban Salsa, New York On2 Mambo, and Lady Styling with passionate, experienced instructors.",
  keywords: "salsa, dance school, roma, mambo, on2, lady styling, cuban salsa",
  openGraph: {
    title: "It's Salsa Movement",
    description: "Where passion meets rhythm. Join us for salsa classes in Roma.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-dark text-salsa-text antialiased">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
