"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: 'Page not found | NoteHub',
  description: 'Sorry, the page you are looking for does not exist.',
  openGraph: {
    title: 'Page not found - NoteHub',
    description: 'Sorry, we could not find the page you are looking for.',
    url: 'https://note-hub.com/',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'NoteHub banner',
      },
    ],
    type: 'website',
  },
};
const NotFound = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.push("/"), 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div>
      <div>
        <h1>404 - Page not found</h1>
        <p>You will be redirected to the homepage in a few seconds…</p>
      </div>
    </div>
  );
};

export default NotFound;