import { notFound } from "next/navigation";
import { pageContent } from "../../lib/page-content";
const valid = ["about", "classes", "contact", "program", "projects"];
export function generateStaticParams() { return valid.map((slug) => ({ slug })); }
export default async function PublicPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const html = pageContent[slug]; if (!valid.includes(slug) || !html) notFound(); return <main dangerouslySetInnerHTML={{ __html: html }} />; }
