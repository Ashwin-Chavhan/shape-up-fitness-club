import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/gallery")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="gallery_images"
      title="Gallery"
      fields={[
        { name: "image_url", label: "Image URL", type: "url" },
        { name: "caption", label: "Caption", type: "text" },
        { name: "category", label: "Category", type: "text" },
      ]}
      columns={[
        { key: "image_url", label: "Preview", render: (v) => <img src={String(v)} alt="" className="h-12 w-16 object-cover rounded" /> },
        { key: "caption", label: "Caption" },
        { key: "category", label: "Category" },
      ]}
    />
  );
}
