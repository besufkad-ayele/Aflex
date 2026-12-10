import { getPublishedTenders } from "@/lib/cms/public-content";
import { ProcurementPageClient } from "./procurement-page-client";

export const metadata = {
  title: "Procurement",
  description: "Official procurement notices and bid documents from AFLEX Academy.",
};

export default async function Procurement() {
  const tenders = await getPublishedTenders();
  return <ProcurementPageClient tenders={tenders} />;
}
