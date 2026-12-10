import { pageContent } from "../../../lib/page-content";
export const metadata = { title: "Contact Us | ATRICK" };
export default function ContactPage() { return <main dangerouslySetInnerHTML={{ __html: pageContent.contact }} />; }
