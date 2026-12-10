import { pageContent } from "../../lib/page-content";
export default function HomePage() { return <main dangerouslySetInnerHTML={{ __html: pageContent.index }} />; }
