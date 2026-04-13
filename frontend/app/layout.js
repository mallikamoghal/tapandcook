import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import { neobrutalism } from "@clerk/themes";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "tapandcook - AI Recipes Platform",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: neobrutalism,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/footerlogo.png" sizes="any" />
        </head>
        <body className={`${inter.className}`}>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Toaster richColors />

          {/* Footer */}
            <footer className="py-8 px-4 border-t border-[#d6d3c4]">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
  <div className="flex items-center gap-2">
    <Image
      src="/footerlogo.png"
      alt="footerlogo"
  width={300}   // higher internal resolution (sharp)
  height={120}  // correct aspect ratio (not square)
  priority
  className="object-contain w-[110px] h-auto"
    />
  
  </div>
              <p className="text-[#636B2F] text-sm">
                Crafted with 💗 by <span className="font-lemtapandCOOK">Mallika Moghal</span>
              </p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
