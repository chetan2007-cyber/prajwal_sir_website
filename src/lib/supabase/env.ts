export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

  const isPlaceholder =
    !url ||
    !anonKey ||
    url.includes("your-project-id") ||
    anonKey.includes("placeholder");

  return {
    url,
    anonKey,
    serviceRoleKey,
    configured: !isPlaceholder,
    serviceConfigured:
      !isPlaceholder &&
      Boolean(serviceRoleKey) &&
      !serviceRoleKey.includes("placeholder"),
  };
}
