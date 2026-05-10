import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation'; // No, should be from 'next/navigation' but next-intl provides robust ways.
import {routing} from '@/i18n/routing';
import type {Metadata} from 'next';
import {Inter, Outfit} from 'next/font/google'; // Actually, let's use Inter for EN, Assistant/Heebo for HE? Or just a system font stack
import '../globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Implementation Specialist | Mechanical Engineer Data Analyst',
  description: 'Business Intelligence Expert Israel. Bridging Mechanical Precision with Data Intelligence.',
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  // Determine text direction
  const dir = locale === 'he' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir}>
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased min-h-screen selection:bg-blue-500/30`}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
