import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Virendra Vikram Singh | Portfolio',
  description: 'Virendra Vikram Singh builds React and Next.js websites and designs Python evaluation tasks for AI coding agents.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><Navbar /><main>{children}</main><Footer /></body></html>;
}
