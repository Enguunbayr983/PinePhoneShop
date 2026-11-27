import Link from "next/link";

export default async function PhoneDetails({ params }) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const data = await response.json();

  return (
    <main className="min-h-screen bg-slate-900 px-6 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/phones"
          className="inline-block rounded-xl bg-slate-800 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
        >
          ← View Other Phones
        </Link>

        <div className="mt-8 flex flex-col items-center gap-10 rounded-2xl bg-slate-800 p-8 shadow-lg md:flex-row">
          {/* Phone Image */}
          <div className="flex w-full items-center justify-center md:w-1/2">
            <img
              src={data.thumbnail}
              alt={data.title}
              className="h-80 w-full object-contain"
            />
          </div>

          {/* Phone Details */}
          <div className="flex w-full flex-col items-center gap-5 text-center md:w-1/2">
            <p className="font-semibold text-slate-400">{data.brand}</p>

            <h1 className="text-3xl font-bold text-white">{data.title}</h1>

            <p className="font-bold text-yellow-400">⭐ {data.rating}</p>

            <p className="leading-7 text-slate-400">{data.description}</p>

            <p className="text-3xl font-bold text-white">${data.price}</p>

            <button className="rounded-xl bg-slate-900 px-10 py-3 font-bold text-white transition duration-200 hover:scale-105 hover:bg-slate-700">
              Buy
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
