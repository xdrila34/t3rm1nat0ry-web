import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <main className="band-white min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-sm font-medium text-[var(--accent-ink)] mb-3">404</p>
        <h1 className="section-headline text-[var(--ink-primary)] mb-4">
          Page not found.
        </h1>
        <p className="section-subhead mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className="btn-apple-primary">
          Return to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
