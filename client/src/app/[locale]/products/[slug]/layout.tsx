import { Metadata } from 'next';
import axiosInstance from '@/api/axios';
import { SITE_NAME, buildAlternates, getLocalizedUrl } from '@/lib/seo';

type ProductMeta = {
  name?: string;
  description?: string;
  images?: Array<{ url?: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const pathname = `/products/${slug}`;
  const fallbackTitle = slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  let product: ProductMeta | null = null;
  try {
    const res = await axiosInstance.get(`/products/${slug}?lang=${locale}`);
    product = res.data as ProductMeta;
  } catch {
    product = null;
  }

  const title = product?.name || fallbackTitle || 'Handcrafted Statue';
  const rawDescription = product?.description?.trim();
  const description = rawDescription
    ? rawDescription.slice(0, 160)
    : `${title} handcrafted by master artisans at ${SITE_NAME} in Boudha, Kathmandu.`;
  const imageUrl = product?.images?.[0]?.url || '/logo.png';

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: getLocalizedUrl(locale, pathname),
      siteName: SITE_NAME,
      images: [{ url: imageUrl, alt: title }],
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
    alternates: buildAlternates(locale, pathname),
  };
}

export default function ProductDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
