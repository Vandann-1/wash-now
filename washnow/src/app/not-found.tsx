import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1>Page not found</h1>
      <p className="lead mt-4">The page may have moved.</p>
      <Link href="/" className="btn btn-primary mt-6">Go to the home page</Link>
    </div>
  );
}
