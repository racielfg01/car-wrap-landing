import type { Metadata } from "next";
import Landing from "@/components/Landing";

export const metadata: Metadata = {
  title: "Prueba",
};

export default async function Prueba({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <Landing params={params} />;
}