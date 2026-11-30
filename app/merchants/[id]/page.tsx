import type { Metadata } from "next";
import { MerchantDetail } from "@/components/merchants/MerchantDetail";
import { getMerchantById } from "@/lib/data";

interface MerchantPageProps {
  params: { id: string };
}

export function generateMetadata({ params }: MerchantPageProps): Metadata {
  return { title: getMerchantById(params.id)?.name ?? "Merchant not found" };
}

export default function MerchantPage({ params }: MerchantPageProps) {
  return <MerchantDetail merchantId={params.id} />;
}
