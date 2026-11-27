import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page page--center">
      <h1 className="page__title">Not found</h1>
      <Link href="/" className="btn">
        Home
      </Link>
    </div>
  );
}
