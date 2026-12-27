'use client';

import type { ReactNode } from 'react';
import Navbar from './Navbar';

export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
