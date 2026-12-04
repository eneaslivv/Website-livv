// Server-side reads of the public CMS RPCs (tenant "livvv"), for pages that render
// portfolio data in their HTML instead of fetching it in the browser.
//
// The anon key is public by design: it already ships in the client bundle, and the
// RPCs only return published rows. app/sitemap.ts and app/projects/[slug]/layout.tsx
// still keep their own copy of these two values.
const SUPABASE_URL = "https://ngswutcpsgdgmmjnfddi.supabase.co"
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5nc3d1dGNwc2dkZ21tam5mZGRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1NzY3NDUsImV4cCI6MjA4MzE1Mjc0NX0.fd_OLVMTOMqN1EF-Ca1EV0MeclzM24kY0rOFDihvzd8"
const TENANT_SLUG = "livvv"

/**
 * Calls a public RPC with the tenant slug. Never throws: on any failure it returns
 * an empty list, so a page can fall back to its own static copy.
 */
export async function fetchPublicRpc<T>(rpcName: string, revalidate = 3600): Promise<T[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${rpcName}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_tenant_slug: TENANT_SLUG }),
      next: { revalidate },
    })
    if (!res.ok) return []
    const data = (await res.json()) as T[]
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}
