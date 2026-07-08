import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://ybwwlhyapoxipsipctwm.supabase.co";

const supabaseKey = "sb_publishable_4VcF7T9hyKm8rlmmS6oNnA_rg9Ks-fP";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
