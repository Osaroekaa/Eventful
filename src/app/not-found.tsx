import Link from 'next/link';

// Show a friendly fallback when a route or record does not exist.
export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-600">
        We couldn’t find what you were looking for. It may have moved, or the
        link may be wrong.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        Back to events
      </Link>
    </main>
  );
}