import { MerchantDetail } from "@/components/merchants/MerchantDetail";

interface MerchantPageProps {
  params: { id: string };
}

export default function MerchantPage({ params }: MerchantPageProps) {
  return <MerchantDetail merchantId={params.id} />;
}
