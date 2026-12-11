import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/testimonials")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="testimonials"
      title="Testimonials"
      fields={[
        { name: "name", label: "Name", type: "text" },
        { name: "role", label: "Role / label", type: "text" },
        { name: "quote", label: "Quote", type: "textarea" },
        { name: "rating", label: "Rating (1–5)", type: "number" },
        { name: "avatar_url", label: "Avatar URL", type: "url" },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "rating", label: "Rating" },
      ]}
    />
  );
}
