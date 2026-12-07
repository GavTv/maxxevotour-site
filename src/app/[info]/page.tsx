import { notFound } from "next/navigation";
import { InfoPage } from "@/components/InfoPage";

const routes = ["style-guide", "licenses", "changelog", "service"];
export function generateStaticParams() { return routes.map((slug) => ({ info: slug })); }
export default async function InfoRoute({ params }: { params: Promise<{ info: string }> }) {
  const { info } = await params;
  if (!routes.includes(info)) notFound();
  return <InfoPage slug={info}/>;
}
