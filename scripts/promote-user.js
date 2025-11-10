'''
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: './.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("Supabase URL or Service Role Key is missing. Make sure to set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your .env.local file");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function promoteUser(email) {
    if (!email) {
        console.error("Please provide a user email.");
        process.exit(1);
    }

    try {
        // First, get the user by email
        const { data: user, error: userError } = await supabase.from('users').select('id').eq('email', email).single();

        if(userError || !user) {
            console.error(`User with email ${email} not found.`);
            return;
        }

        // Now, update the user's role in the profiles table
        const { error: profileError } = await supabase
            .from('profiles')
            .update({ role: 'admin' })
            .eq('id', user.id);

        if (profileError) {
            console.error("Error updating user role:", profileError.message);
        } else {
            console.log(`User ${email} has been promoted to admin.`);
        }
    } catch (error) {
        console.error("An unexpected error occurred:", error.message);
    }
}

const userEmail = process.argv[2];
promoteUser(userEmail);
'''