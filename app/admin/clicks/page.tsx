import { createAdminClient } from "@/lib/supabase/admin";
import type { Click } from "@/lib/types";

export default async function AdminClicksPage() {
  const supabase = createAdminClient();
  const { data: clicks, error } = await supabase
    .from("clicks")
    .select("*, products(name)")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) throw new Error(error.message);

  return (
    <div>
      <h1>Recent clicks</h1>
      <p>Showing the latest 200.</p>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>
            <th>When</th>
            <th>Product</th>
            <th>Platform</th>
            <th>Country</th>
            <th>UTM campaign</th>
            <th>Destination</th>
          </tr>
        </thead>
        <tbody>
          {(clicks as (Click & { products: { name: string } | null })[] | null)?.map((click) => (
            <tr key={click.id} style={{ borderBottom: "1px solid #eee" }}>
              <td>{new Date(click.created_at).toLocaleString()}</td>
              <td>{click.products?.name ?? "—"}</td>
              <td>{click.platform ?? "—"}</td>
              <td>{click.country ?? "—"}</td>
              <td>{click.utm_campaign ?? "—"}</td>
              <td style={{ maxWidth: 320, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {click.destination_url}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {clicks?.length === 0 && <p>No clicks logged yet.</p>}
    </div>
  );
}
