import { Metadata } from 'next';
import { SITE_NAME, buildAlternates, getLocalizedUrl } from '@/lib/seo';

const titles: Record<string, string> = {
  en: 'Gallery & Statues',
  ne: 'मूर्ति संग्रह',
  zh: '雕塑作品集',
  de: 'Galerie & Statuen',
  fr: 'Galerie & Statues',
  es: 'Galería y Estatuas',
};

const descriptions: Record<string, string> = {
  en: 'Browse hand-carved Buddhist metal statues, ritual art, and Himalayan handicrafts crafted in Boudha, Kathmandu.',
  ne: 'बौद्ध, काठमाडौंमा हस्तनिर्मित धातुका मूर्तिहरू, अनुष्ठान कला र हिमाली हस्तकलाको संग्रह हेर्नुहोस्।',
  zh: '浏览在加德满都博达哈手工雕刻的佛教金属雕像、法器与喜马拉雅手工艺品。',
  de: 'Entdecken Sie handgefertigte buddhistische Metallstatuen, rituelle Kunst und Kunsthandwerk aus Boudha, Kathmandu.',
  fr: 'Découvrez notre collection de statues bouddhistes en métal sculptées à la main et d’art rituel de Boudha, Katmandou.',
  es: 'Explora estatuas budistas de metal talladas a mano y arte ritual de Boudha, Katmandú.',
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
      url: getLocalizedUrl(locale, '/products'),
      siteName: SITE_NAME,
      locale,
      type: 'website',
    },
    alternates: buildAlternates(locale, '/products'),
  };
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
