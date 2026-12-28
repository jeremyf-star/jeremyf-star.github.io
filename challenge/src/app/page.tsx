import { FundDashboard } from "@/components/FundDashboard";
import { getAccountView, getFundView } from "@/lib/portfolio";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  const [initialFund, initialAccount] = await Promise.all([
    getFundView(),
    getAccountView("baseline"),
  ]);
  return (
    <FundDashboard initialFund={initialFund} initialAccount={initialAccount} />
  );
}
