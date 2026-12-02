import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Nexora - Next",
  description: "Proyecto Next.js, con DrizzleORM",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full`}
    >
      <body className={`${spaceGrotesk.variable}`}>
        {children}

        <Toaster
          position="top-center"
          toastOptions={{
            // Estilos generales para todos los toasts
            style: {
              background: '#1f2937', // Gris oscuro / negro
              color: '#f9fafb',      // Texto blanco
              border: '1px solid #374151',
            },
            // Colores de íconos según el tipo
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#1f2937',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#1f2937',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
