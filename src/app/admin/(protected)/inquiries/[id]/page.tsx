import { InquiryDetail } from "@/components/admin/InquiryDetail";

export default async function AdminInquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <InquiryDetail id={id} />;
}
