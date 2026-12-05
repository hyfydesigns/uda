import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site flex flex-col items-center py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="heading-xl mt-2">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you are looking for may have moved or no longer exists.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}
