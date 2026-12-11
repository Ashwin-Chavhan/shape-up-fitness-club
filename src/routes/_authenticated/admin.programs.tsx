import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/programs")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="programs"
      title="Programs"
      subtitle="Training programs shown on the homepage."
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "slug", label: "Slug", type: "text", required: true, placeholder: "strength" },
        { name: "description", label: "Description", type: "textarea", rows: 3 },
        { name: "image_url", label: "Image URL", type: "url" },
        { name: "duration", label: "Duration", type: "text", placeholder: "45–60 min" },
        { name: "level", label: "Level", type: "text", placeholder: "All levels" },
        { name: "icon", label: "Icon (Lucide name)", type: "text", placeholder: "Dumbbell" },
      ]}
      columns={[
        { key: "title", label: "Title" },
        { key: "level", label: "Level" },
        { key: "duration", label: "Duration" },
      ]}
    />
  );
}
