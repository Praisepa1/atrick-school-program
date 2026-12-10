import { pageContent } from "../../../lib/page-content";
export const metadata = { title: "About Us | ATRICK" };
export default function AboutPage() { return <main dangerouslySetInnerHTML={{ __html: pageContent.about }} />; }
