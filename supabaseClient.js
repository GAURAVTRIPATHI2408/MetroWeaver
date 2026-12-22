/* MetroWeaver Supabase public client configuration.
   The publishable key is designed for browser use.
   Database access is controlled by Row Level Security policies. */
(function () {
    const SUPABASE_URL = "https://nuvlhaeehmcnaybxwshh.supabase.co";
    const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_jiWDPO2tQzFEp1-Fj6c8Kg_KW4WlbFk";

    if (!window.supabase || !window.supabase.createClient) {
        console.error("Supabase JavaScript library did not load.");
        return;
    }

    window.metroWeaverSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

    console.log("MetroWeaver shared testing database client initialized.");
})();