import { Cairo } from 'next/font/google';
import "./globals.css";

// Configure the Cairo font
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'], // Choose the weights you need
  variable: '--font-cairo', // Define a CSS variable name
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-cairo">
        {children}
      </body>
    </html>
  );
}