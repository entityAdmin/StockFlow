import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json({ valid: false, error: 'Missing token' }, { status: 400 });
    }

    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);

    // Check if invitation exists and is valid
    const { data: invitation, error } = await supabase
      .from('staff_invitations')
      .select('*')
      .eq('invitation_token', token)
      .eq('status', 'pending')
      .gt('expires_at', new Date().toISOString())
      .single();

    if (error || !invitation) {
      return NextResponse.json({
        valid: false,
        error: 'Invalid or expired invitation'
      }, { status: 400 });
    }

    return NextResponse.json({
      valid: true,
      invitation: {
        email: invitation.email,
        full_name: invitation.full_name,
        invited_by: invitation.invited_by
      }
    });

  } catch (error) {
    console.error('Verify invitation error:', error);
    return NextResponse.json({ valid: false, error: 'Internal server error' }, { status: 500 });
  }
}