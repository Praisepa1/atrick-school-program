import { pageContent } from "../../../lib/page-content";
export const metadata = { title: "Student Projects | ATRICK" };
export default function ProjectsPage() { return <main dangerouslySetInnerHTML={{ __html: pageContent.projects }} />; }
