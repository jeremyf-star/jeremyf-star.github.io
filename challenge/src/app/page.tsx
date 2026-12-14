import { Tracker } from "@/components/Tracker";
import { getPortfolioView } from "@/lib/portfolio";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  const initial = await getPortfolioView();
  return <Tracker initial={initial} />;
}
