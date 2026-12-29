import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getArticlePages, findArticleBySlug } from "@/lib/data";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import BannerHeader from "@/components/ui/BannerHeader";
import Faq from "@/components/ui/Faq";
import { parseSchemaCode } from "@/lib/metadata";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Every `article_all` CMS article that has no page of its own (About Us, Experience, ...) is served
// here at /<slug>. Fixed routes (/rooms, /blog, ...) win over this one; a slug the CMS does not
// have is a 404 - there is no static copy to fall back to.
export async function generateStaticParams() {
  return (await getArticlePages()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticleBySlug(slug);
  if (!article) return buildMetadata("article", {}, `/${slug}`);
  return buildMetadata(
    "article",
    {
      title: article.metaTitle || article.title,
      description: article.metaDescription || undefined,
      image: article.shareImage || article.image || undefined,
    },
    `/${slug}`
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await findArticleBySlug(slug);
  if (!article) notFound();
  const ld = parseSchemaCode(article.schemaCode);

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: article.title, path: `/${slug}` },
          ]),
        ]}
      />
      {ld && <JsonLd schema={ld} />}
      <PageSchemas slug={slug} />
      <BannerHeader slug={slug} title={article.title} image={article.image} />

      <section className="py-16 lg:py-24">
        <div className="wrap cms" dangerouslySetInnerHTML={{ __html: article.content }} />
      </section>
      {article.faqs.length > 0 ? <Faq items={article.faqs} /> : <PageFaq slug={slug} />}
    </main>
  );
}
