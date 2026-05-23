import "./globals.css";

export const metadata = {
  title: "Adimods",
  description: "A curated file distribution platform for Minecraft assets.",
  icons: {
    icon: "../public/logo_withouttext.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-neutral-900 text-white">{children}</body>
    </html>
  );
}
