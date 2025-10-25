import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import './globals.css';
import { Providers } from "@/components/Providers";
const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${poppins.variable} ${jetbrainsMono.variable} antialiased app-bg`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}


