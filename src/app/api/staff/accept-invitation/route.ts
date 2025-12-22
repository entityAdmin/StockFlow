import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { token, password } = await request.json();

    if (!token || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);

    // Get invitation details
    const { data: invitation, error: inviteError } = await supabase
      .from('staff_invitations')
      .select('*')
      .eq('invitation_token', token)
      .eq('status', 'pending')
      .gt('expires_at', new Date().toISOString())
      .single();

    if (inviteError || !invitation) {
      return NextResponse.json({ error: 'Invalid or expired invitation' }, { status: 400 });
    }

    // Create the user account
    const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
      email: invitation.email,
      password,
      user_metadata: {
        full_name: invitation.full_name
      },
      email_confirm: true // Auto-confirm email for staff accounts
    });

    if (createError) {
      return NextResponse.json({ error: createError.message }, { status: 400 });
    }

    // Create profile for the staff user
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: newUser.user!.id,
        full_name: invitation.full_name,
        role: 'staff'
      });

    if (profileError) {
      console.error('Failed to create profile for staff user:', profileError);
      // Try to delete the user if profile creation fails
      await supabase.auth.admin.deleteUser(newUser.user!.id);
      return NextResponse.json({ error: 'Failed to create user profile' }, { status: 500 });
    }

    // Update invitation status
    const { error: updateError } = await supabase
      .from('staff_invitations')
      .update({
        status: 'accepted',
        accepted_at: new Date().toISOString()
      })
      .eq('id', invitation.id);

    if (updateError) {
      console.error('Failed to update invitation status:', updateError);
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Accept invitation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}