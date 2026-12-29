import "./globals.css";

export const metadata = {
  title: "Fathir Ilham Hendri — Front-end Developer",
  description:
    "Portfolio of Fathir Ilham Hendri, Informatics student and front-end developer who enjoys building thoughtful digital experiences.",
  metadataBase: new URL("https://petirrozora.vercel.app"),
  openGraph: {
    title: "Fathir Ilham Hendri — Selected Work",
    description: "A collection of things I build, learn, and care about.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
