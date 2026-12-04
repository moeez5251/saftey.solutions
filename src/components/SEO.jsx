import { Helmet } from 'react-helmet-async';
import { mergeKeywords } from '../data/seoKeywords';

const formatSeoTitle = (rawTitle = '', maxLen = 65) => {
  const brand = 'SS Safety Solutions';
  const clean = String(rawTitle).replace(/[\r\n\s]+/g, ' ').trim();
  if (!clean) return brand;
  const withBrand = clean.includes(brand) ? clean : `${clean} | ${brand}`;
  if (withBrand.length <= maxLen) return withBrand;

  const base = clean
    .replace(/\s*\|\s*SS Safety Solutions(\s*Pakistan)?$/i, '')
    .trim();
  if (base.length <= maxLen) return base;

  const sliced = base.slice(0, maxLen - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 25 ? sliced.slice(0, lastSpace) : sliced) + '...';
};

const truncateDescription = (text = '', maxLen = 160) => {
  const clean = String(text).replace(/[\r\n\s]+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced) + '...';
};

const SEO = ({
  title = 'SS Safety Solutions | Premium Safety Equipment & Protective Gear Pakistan',
  description = 'Leading supplier of premium safety equipment, protective gear, fire fighting systems, and rescue equipment in Pakistan. Quality safety solutions for industrial, construction, and emergency services.',
  keywords = 'safety equipment, protective gear, fire fighting equipment, rescue equipment, personal protective equipment, PPE, safety shoes, road safety, fire alarm systems, fall arrest systems, laboratory safety, Pakistan',
  url = 'https://sssafetysolutions.pk/',
  image = '/og-image.jpg',
  type = 'website',
  article = false,
  publishedTime,
  modifiedTime,
  author,
  category,
  tags,
  breadcrumbs,
  schema,
  
  productPrice,
  productPriceCurrency = 'PKR',
  productAvailability = 'instock',
  productBrand,
  productRating,
  productReviewCount,
  noindex = false
}) => {
  const fullTitle = formatSeoTitle(title, 65);
  const mergedKeywords = mergeKeywords(keywords);
  const metaDescription = truncateDescription(description, 160);
  const absoluteImage = image && image.startsWith('http')
    ? image
    : `https://sssafetysolutions.pk${image && image.startsWith('/') ? image : `/${image || 'og-image.jpg'}`}`;

  
  const breadcrumbSchema = breadcrumbs ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": breadcrumb.name,
      "item": breadcrumb.url
    }))
  } : null;

  
  const combinedSchema = schema ?
    Array.isArray(schema) ? [...(breadcrumbSchema ? [breadcrumbSchema] : []), ...schema] :
      [breadcrumbSchema, schema].filter(Boolean) :
    breadcrumbSchema ? [breadcrumbSchema] : [];

  const canonicalUrl = url && url.endsWith('/') && url !== 'https://sssafetysolutions.pk/' 
    ? url.slice(0, -1) 
    : (url || 'https://sssafetysolutions.pk/');

  return (
    <Helmet>
      {}
      <title>{fullTitle}</title>

      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {!noindex && <meta name="robots" content="index, follow" />}
      <meta name="title" content={fullTitle} />
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={mergedKeywords} />
      <meta name="author" content="SS Safety Solutions" />
      <link rel="canonical" href={canonicalUrl} />
      {}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:site_name" content="SS Safety Solutions" />
      <meta property="og:locale" content="en_US" />

      {}
      {type === 'product' && (
        <>
          {productPrice && <meta property="product:price:amount" content={productPrice} />}
          <meta property="product:price:currency" content={productPriceCurrency} />
          <meta property="product:availability" content={productAvailability} />
          {productBrand && <meta property="product:brand" content={productBrand} />}
        </>
      )}

      {}
      {article && (
        <>
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          {author && <meta property="article:author" content={author} />}
          {category && <meta property="article:section" content={category} />}
          {tags && tags.map(tag => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
        </>
      )}

      {}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={absoluteImage} />
      <meta name="twitter:image:alt" content={fullTitle} />

      {}
      {type === 'product' && (
        <>
          {productPrice && (
            <>
              <meta name="twitter:label1" content="Price" />
              <meta name="twitter:data1" content={productPrice} />
            </>
          )}
          {productRating && (
            <>
              <meta name="twitter:label2" content="Rating" />
              <meta name="twitter:data2" content={`${productRating} (${productReviewCount || '200+'} reviews)`} />
            </>
          )}
        </>
      )}

      {}
      {combinedSchema.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(combinedSchema.length === 1 ? combinedSchema[0] : combinedSchema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;