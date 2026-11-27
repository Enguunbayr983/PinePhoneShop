"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col mt-10 bg-slate-100 p-9 ">
      <div className="flex flex-col items-center justify-center gap-5">
        <h1 className="font-bold text-3xl text-black">📱Pine Phone Shop</h1>
        <p className="text-gray-700">Choose your new phone from this site.</p>

        <Link
          href="/phones"
          className="rounded-xl font-bold text-white bg-slate-900 p-4"
        >
          View Phones
        </Link>
      </div>
    </main>
  );
}
