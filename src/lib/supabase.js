import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://gbfmqekkoefapiakdmud.supabase.co';
const supabaseKey = 'sb_publishable_xPXOcLVnMTpcPSlF0RzPag_dF-3KQ98';

const supabase = createClient(supabaseUrl, supabaseKey, {
	auth: {
		autoRefreshToken: true,
		persistSession: true,
		detectSessionInUrl: true,
	},
});

export default supabase;
