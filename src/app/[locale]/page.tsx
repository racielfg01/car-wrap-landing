import Landing from "@/components/Landing";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <Landing params={params} />;
}