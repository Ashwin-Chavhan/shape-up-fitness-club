import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/faqs")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="faqs"
      title="FAQs"
      fields={[
        { name: "question", label: "Question", type: "text" },
        { name: "answer", label: "Answer", type: "textarea", rows: 4 },
        { name: "category", label: "Category", type: "text" },
      ]}
      columns={[
        { key: "question", label: "Question" },
        { key: "category", label: "Category" },
      ]}
    />
  );
}
