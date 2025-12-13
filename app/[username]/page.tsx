import { notFound } from "next/navigation";
import { getCreatorByUsername } from "@/lib/creators";
import { TipPageClient } from "./TipPageClient";

interface Props {
  params: Promise<{ username: string }>;
}

export default async function CreatorTipPage({ params }: Props) {
  const { username } = await params;
  const creator = await getCreatorByUsername(username);

  if (!creator) {
    notFound();
  }

  return <TipPageClient creator={creator} />;
}

export async function generateMetadata({ params }: Props) {
  const { username } = await params;
  const creator = await getCreatorByUsername(username);

  if (!creator) {
    return { title: "Creator Not Found" };
  }

  return {
    title: `Support ${creator.displayName} | Buy Me a Coffee`,
    description: creator.bio || `Support ${creator.displayName} with USDC`,
  };
}
