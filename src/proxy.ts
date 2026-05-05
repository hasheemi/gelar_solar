import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const token = request.cookies.get('__session')
  const { pathname } = request.nextUrl

  if (!token && pathname.startsWith('/koordinator')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (!token && pathname.startsWith('/warga')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/koordinator/:path*', '/warga/:path*'],
}
