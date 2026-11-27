import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "You're in" };

export default function ThanksPage() {
  return (
    <div className="page page--center">
      <h1 className="page__title">You&apos;re in.</h1>
      <p className="lede">Your tickets and receipt are on their way to your email.</p>
      <Link href="/shows" className="btn">
        Back to shows
      </Link>
    </div>
  );
}
