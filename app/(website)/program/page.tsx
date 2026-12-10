import { pageContent } from "../../../lib/page-content";
export const metadata = { title: "Our Program | ATRICK" };
export default function ProgramPage() { return <main dangerouslySetInnerHTML={{ __html: pageContent.program }} />; }
