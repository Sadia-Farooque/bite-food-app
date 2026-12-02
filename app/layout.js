import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Bite | Food Ordering",
  description: "Order your favourite food online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen antialiased">
        <Providers>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
          <footer className="text-center text-sm text-zinc-500 py-8 border-t border-zinc-800 mt-16">
            Bite © 2026 · Built by SADIA FATIMA 
          </footer>
        </Providers>
      </body>
    </html>
  );
}