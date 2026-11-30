// The two public surfaces people move between: the product one-pager and the live festival demo.
export type SurfaceId = 'onepager' | 'demo';

export const surfaces = [
  { id: 'onepager', label: 'One-pager', href: '/', hint: 'The product story, section by section' },
  { id: 'demo', label: 'Live demo', href: '/festival', hint: 'Try the festival journey yourself' },
] as const;

export function activeSurface(pathname: string): SurfaceId | null {
  if (pathname === '/' || pathname === '/showcase' || pathname.startsWith('/showcase/')) return 'onepager';
  if (pathname === '/festival' || pathname.startsWith('/festival/')) return 'demo';
  return null;
}
