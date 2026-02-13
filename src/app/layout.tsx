import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eduardo Aguad — CTO & Tech Creator",
  description:
    "Sitio personal de Eduardo Aguad. CTO en MEAT, creador de contenido de tecnología. Python, AI, Langchain, Ollama y más.",
  openGraph: {
    title: "Eduardo Aguad — CTO & Tech Creator",
    description:
      "CTO en MEAT · Creador de contenido de tecnología · Python, AI, Langchain, Ollama",
    url: "https://aguad.dev",
    siteName: "Eduardo Aguad",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eduardo Aguad — CTO & Tech Creator",
    description: "CTO en MEAT · Creador de contenido de tecnología",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
