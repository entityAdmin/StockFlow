import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user?.id)
    .single()

  const userRole = profile?.role

  // Define routes
  const protectedAdminRoutes = ['/admin', '/admin/dashboard', '/admin/clients', '/admin/settings', '/admin/reports', '/admin/integrations', '/admin/announcements', '/admin/logs', '/admin/support'];
  const protectedStaffRoutes = ['/staff', '/staff/dashboard', '/staff/inventory', '/staff/sales', '/staff/profile'];
  const protectedClientRoutes = ['/dashboard', '/inventory', '/sales', '/settings', '/reports'];
  const authRoutes = ['/login', '/signup', '/confirm-email'];
  const publicRoutes = ['/terms']; // Add any other public routes here

  const allProtectedRoutes = [...protectedAdminRoutes, ...protectedStaffRoutes, ...protectedClientRoutes, '/'];

  const { pathname } = request.nextUrl;

  // If user is not logged in, redirect protected routes to login
  if (!user && allProtectedRoutes.some(route => pathname.startsWith(route) && route !== '/')) {
      if(pathname.startsWith('/api')) return response; // Don't redirect api routes
      if(publicRoutes.some(route => pathname.startsWith(route))) return response; // Don't redirect public routes
      return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user is logged in, handle redirection and route protection
  if (user) {
    const getDashboardUrl = (role: string) => {
      switch (role) {
        case 'admin':
          return '/admin/dashboard';
        case 'staff':
          return '/staff/dashboard';
        default:
          return '/dashboard';
      }
    };

    const dashboardUrl = getDashboardUrl(userRole);

    // Redirect from auth routes to the appropriate dashboard
    if (authRoutes.includes(pathname)) {
      return NextResponse.redirect(new URL(dashboardUrl, request.url));
    }
    
    // Redirect from root to the appropriate dashboard
    if (pathname === '/') {
        return NextResponse.redirect(new URL(dashboardUrl, request.url));
    }

    // Role-based route protection
    if (pathname.startsWith('/admin') && userRole !== 'admin') {
      return NextResponse.redirect(new URL(getDashboardUrl(userRole), request.url));
    }
    if (pathname.startsWith('/staff') && userRole !== 'staff' && userRole !== 'admin') { // Admins can access staff routes
      return NextResponse.redirect(new URL(getDashboardUrl(userRole), request.url));
    }
    if (protectedClientRoutes.some(route => pathname.startsWith(route)) && userRole !== 'client' && userRole !== 'admin' && userRole !== 'staff') {
        return NextResponse.redirect(new URL(getDashboardUrl(userRole), request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
