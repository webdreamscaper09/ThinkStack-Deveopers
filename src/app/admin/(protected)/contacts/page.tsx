import { Suspense } from "react";
import { ContactsList } from "@/components/admin/ContactsList";
import { LoadingState } from "@/components/admin/ui";

export default function AdminContactsPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading contacts…" />}>
      <ContactsList />
    </Suspense>
  );
}
