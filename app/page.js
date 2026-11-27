import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="flex w-full max-w-2xl flex-col items-center justify-center gap-5 rounded-2xl bg-slate-800 p-12 text-center shadow-lg">
        <h1 className="text-3xl font-bold text-white">📱 Pine Phone Shop</h1>

        <p className="text-slate-300">Choose your new phone from our shop.</p>

        <Link
          href="/phones"
          className="rounded-xl bg-slate-900 px-7 py-3 font-bold text-white transition-all duration-200 hover:bg-slate-700 hover:scale-105"
        >
          View Phones →
        </Link>
      </div>
    </main>
  );
}
