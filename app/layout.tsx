import type { Metadata } from 'next';
import './globals.css';
import './ocr.css';
export const metadata: Metadata = { title: 'Bill Box — financial clarity', description: 'Bills, warranties and EMIs in one place.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>; }
