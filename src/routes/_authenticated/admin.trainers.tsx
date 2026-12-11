import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/trainers")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="trainers"
      title="Trainers"
      fields={[
        { name: "name", label: "Name", type: "text" },
        { name: "role", label: "Role", type: "text" },
        { name: "bio", label: "Bio", type: "textarea" },
        { name: "image_url", label: "Photo URL", type: "url" },
        { name: "specialties", label: "Specialties", type: "csv", help: "Comma-separated" },
        { name: "instagram", label: "Instagram URL", type: "url" },
        { name: "twitter", label: "Twitter URL", type: "url" },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "specialties", label: "Specialties", render: (v) => Array.isArray(v) ? v.join(", ") : "" },
      ]}
    />
  );
}
