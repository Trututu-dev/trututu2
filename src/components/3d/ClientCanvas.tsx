'use client';

import dynamic from 'next/dynamic';
import { ComponentType, Suspense } from 'react';

// Helper to create a dynamically imported Three.js canvas component
// that is safe for SSR (no window access during server rendering)
export function createClientCanvas<P extends object>(
  factory: () => Promise<{ default: ComponentType<P> }>
) {
  const DynamicComponent = dynamic(factory, {
    ssr: false,
    loading: () => <div className="w-full h-full bg-bg" />,
  });

  return function ClientCanvas(props: P) {
    return (
      <Suspense fallback={<div className="w-full h-full bg-bg animate-pulse" />}>
        <DynamicComponent {...props} />
      </Suspense>
    );
  };
}
