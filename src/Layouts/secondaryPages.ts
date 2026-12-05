
export interface SecondaryPage {
  path: string
  title: string
  hideBottomNav?: boolean
}

// Configuración de las páginas secundarias de VI
export const SECONDARY_PAGES: SecondaryPage[] = [
  {
    path: '/profile',
    title: 'Meu perfil',
    hideBottomNav: true,
  },
  {
    path: '/business/create',
    title: 'Criar negócio',
    hideBottomNav: true,
  },
  {
    path: '/business/create/welcome',
    title: 'Bem-vindo',
    hideBottomNav: true,
  },
  {
    path: '/business/admin/myBusiness',
    title: 'Meus Negocios',
    hideBottomNav: true,
  },
  {
    path: '/business/create/status',
    title: 'Novo negocio',
    hideBottomNav: true,
  },
  {
    path: '/business/admin/analytics',
    title: 'Analytics',
    hideBottomNav: true,
  }

]

const matches = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`)

export function getSecondaryPage(
  pathname: string,
): SecondaryPage | undefined {
  return [...SECONDARY_PAGES]
    .sort((a, b) => b.path.length - a.path.length)
    .find((page) => matches(pathname, page.path))
}

export function shouldShowBottomNav(pathname: string): boolean {
  const page = getSecondaryPage(pathname)

  return !page?.hideBottomNav
}
