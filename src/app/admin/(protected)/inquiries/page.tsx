import { Suspense } from "react";
import { InquiriesList } from "@/components/admin/InquiriesList";
import { LoadingState } from "@/components/admin/ui";

export default function AdminInquiriesPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading enquiries…" />}>
      <InquiriesList />
    </Suspense>
  );
}
