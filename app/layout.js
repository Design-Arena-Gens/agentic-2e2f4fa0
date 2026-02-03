import "./globals.css";

export const metadata = {
  title: "Finder Trash Animation",
  description: "2x2 image grid with Mac Finder style trashing animation."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
