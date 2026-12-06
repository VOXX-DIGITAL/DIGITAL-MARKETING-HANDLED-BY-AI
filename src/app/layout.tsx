import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'VOXX AI Marketing Engine', description: 'Beyond Code. Beyond Ordinary.', manifest: '/manifest.json' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
