import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { ScrollProgress } from '@/components/scroll-progress';
import { Alegreya } from 'next/font/google';
import { FloatingBookingButton } from '@/components/floating-booking-button';

const alegreya = Alegreya({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-alegreya',
});


export const metadata: Metadata = {
  title: 'Eva Nyangasi | Gospel Artist & Worship Leader',
  description: 'A Resonating Symphony of Resilience, Faith, and Musical Excellence',
  openGraph: {
    title: 'Eva Nyangasi | Gospel Artist',
    description: 'Professional Electronic Press Kit for Eva Nyangasi',
    images: ['https://res.cloudinary.com/da5j0zjok/image/upload/v1765477763/WhatsApp_Image_2025-12-06_at_7.03.33_PM_ywxqev.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${alegreya.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          {children}
          <FloatingBookingButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
