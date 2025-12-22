import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createShop } from '@/lib/shop';

import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);
    await supabase.auth.exchangeCodeForSession(code);

    // Create profile for new users
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single();

      if (!existingProfile) {
        // Create profile with client role for new users
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            full_name: user.user_metadata?.full_name || null,
            role: 'client'
          })
          .select()
          .single();

        if (profileError) {
          console.error('Error creating profile:', profileError);
        } else {
          // Create shop for client users
          try {
            const businessName = user.user_metadata?.business_name || `${user.user_metadata?.full_name || 'User'}'s Shop`;
            await createShop(user.id, businessName);
          } catch (shopError) {
            console.error('Error creating shop:', shopError);
            // Don't fail the entire process if shop creation fails
          }
        }
      }
    }
  }

  // URL to redirect to after sign in process completes
  return NextResponse.redirect(requestUrl.origin);
}