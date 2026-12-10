import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// La app es dinámica (Supabase + cookies), así que no necesita caché incremental.
export default defineCloudflareConfig();
