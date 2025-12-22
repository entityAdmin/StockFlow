import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);

    // Try to create the admin user (this will fail if it already exists)
    const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
      email: 'collinslagat1901@gmail.com',
      password: '123456789Q',
      user_metadata: {
        full_name: 'Admin User'
      },
      email_confirm: true // Auto-confirm email for admin account
    });

    if (createError) {
      // If user already exists, that's fine
      if (createError.message.includes('already registered')) {
        return NextResponse.json({ exists: true });
      }
      return NextResponse.json({ error: createError.message }, { status: 400 });
    }

    // Create profile for the admin user
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: newUser.user!.id,
        full_name: 'Admin User',
        role: 'admin'
      });

    if (profileError) {
      console.error('Failed to create profile for admin user:', profileError);
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Admin creation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}