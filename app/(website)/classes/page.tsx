import { pageContent } from "../../../lib/page-content";
export const metadata = { title: "Classes | ATRICK" };
export default function ClassesPage() { return <main dangerouslySetInnerHTML={{ __html: pageContent.classes }} />; }
