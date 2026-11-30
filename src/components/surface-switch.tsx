import { Link, useLocation } from 'react-router-dom';
import { activeSurface, surfaces } from '@/lib/surfaces';

export function SurfaceSwitch({ className = '' }: { className?: string }) {
  const { pathname } = useLocation();
  const current = activeSurface(pathname);
  return (
    <nav aria-label="Switch between the one-pager and the live demo" className={`surface-switch ${className}`.trim()}>
      {surfaces.map((surface) => (
        <Link key={surface.id} to={surface.href} title={surface.hint} aria-current={current === surface.id ? 'page' : undefined}>
          {surface.label}
        </Link>
      ))}
    </nav>
  );
}
