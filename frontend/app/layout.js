export const metadata = {
  title: 'Nirvik Shaha Rudra',
  description: 'Personal portfolio of Nirvik Shaha Rudra',
};

import '../styles/globals.css';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sora bg-navy text-gray-200">
        <Navbar />
        <main className="container py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}


