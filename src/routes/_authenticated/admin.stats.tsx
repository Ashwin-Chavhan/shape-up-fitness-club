import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/stats")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="site_stats"
      title="Homepage stats"
      hasPublished={true}
      fields={[
        { name: "label", label: "Label", type: "text" },
        { name: "value", label: "Value", type: "number" },
        { name: "prefix", label: "Prefix", type: "text" },
        { name: "suffix", label: "Suffix", type: "text" },
      ]}
      columns={[
        { key: "label", label: "Label" },
        { key: "value", label: "Value" },
        { key: "suffix", label: "Suffix" },
      ]}
    />
  );
}
