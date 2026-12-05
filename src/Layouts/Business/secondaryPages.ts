
const BUSINESS_BOTTOM_NAV_PAGES = [
  '/business/admin/analytics',
  '/business/admin/ads',
  '/business/admin/financial',
]

export function shouldShowBusinessBottomNav(pathname: string): boolean {
  return BUSINESS_BOTTOM_NAV_PAGES.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  )
}
