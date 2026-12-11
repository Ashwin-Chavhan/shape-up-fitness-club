import { createFileRoute } from "@tanstack/react-router";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/_authenticated/admin/pricing")({ component: Page });

function Page() {
  return (
    <ResourceManager
      table="pricing_plans"
      title="Pricing plans"
      fields={[
        { name: "name", label: "Name", type: "text" },
        { name: "tagline", label: "Tagline", type: "text" },
        { name: "price", label: "Price", type: "number" },
        { name: "interval", label: "Interval", type: "text", placeholder: "month" },
        { name: "features", label: "Features", type: "csv", help: "Comma-separated bullet points" },
        { name: "cta_label", label: "CTA label", type: "text" },
        { name: "highlighted", label: "Highlighted", type: "bool" },
      ]}
      columns={[
        { key: "name", label: "Name" },
        { key: "price", label: "Price", render: (v, r) => `₹${new Intl.NumberFormat("en-IN").format(Number(v))}/${r.interval}` },
        { key: "highlighted", label: "Featured", render: (v) => (v ? "Yes" : "") },
      ]}
    />
  );
}
