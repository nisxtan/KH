import { Metadata } from 'next';
import { SITE_NAME, buildAlternates, getLocalizedUrl } from '@/lib/seo';

const titles: Record<string, string> = {
  en: 'Contact & Custom Orders',
  ne: 'सम्पर्क र विशेष अर्डर',
  zh: '联系与定制',
  de: 'Kontakt & Sonderanfertigungen',
  fr: 'Contact & Commandes',
  es: 'Contacto y Pedidos',
};

const descriptions: Record<string, string> = {
  en: 'Contact Kiran Handicraft Enterprises in Boudha, Kathmandu for wholesale inquiries, custom commissions, and showroom visits.',
  ne: 'थोक खरिद, विशेष मूर्ति अर्डर र शोरुम भ्रमणका लागि बौद्ध, काठमाडौंस्थित किरण हस्तकला उद्योगमा सम्पर्क गर्नुहोस्।',
  zh: '联系位于加德满都博达哈的基兰手工艺品企业，咨询批发、定制雕像及展厅参观。',
  de: 'Kontaktieren Sie Kiran Handicraft Enterprises in Boudha, Kathmandu für Großhandel und Sonderanfertigungen.',
  fr: 'Contactez Kiran Handicraft Enterprises à Boudha, Katmandou pour vos demandes de gros et commandes sur mesure.',
  es: 'Contacta con Kiran Handicraft Enterprises en Boudha, Katmandú para consultas mayoristas y encargos.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: getLocalizedUrl(locale, '/contact'),
      siteName: SITE_NAME,
      locale,
      type: 'website',
    },
    alternates: buildAlternates(locale, '/contact'),
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
