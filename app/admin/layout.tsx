import Link from "next/link";
import { logout } from "./login/actions";

// Every /admin page shows live, per-session data behind the proxy auth check
// in proxy.ts — none of it should be prerendered or cached at build time.
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <nav
        style={{
          width: 200,
          padding: 16,
          borderRight: "1px solid #ddd",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <strong>LookerSight Admin</strong>
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/products">Products</Link>
        <Link href="/admin/articles">Articles</Link>
        <Link href="/admin/clicks">Clicks</Link>
        <form action={logout}>
          <button type="submit">Log out</button>
        </form>
      </nav>
      <main style={{ flex: 1, padding: 24 }}>{children}</main>
    </div>
  );
}
