import Link from "next/link";

export default async function PhoneDetails({ params }) {
  const test = await params;
  const id = test.id;

  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const data = await response.json();
  return (
    <main className="flex flex-col bg-slate-100 p-10 ">
      <div className="flex gap-5 w-[100%]">
        <div className="w-[50%]">
          <Link
            href="/phones"
            className="rounded-xl font-bold text-white bg-slate-900 p-4"
          >
            View Other Phones
          </Link>
          <img src={data.thumbnail} className="w-full h-100 " />
        </div>
        <div className="flex flex-col items-center justify-center gap-5 w-[50%]">
          <p className="font-bold text-gray-400 text-xl">{data.brand}</p>
          <p className="text-3xl font-bold">{data.title}</p>
          <p className="font-bold text-gray-400 text-xl">⭐️ {data.rating}</p>

          <p className="text-xl font-bold text-gray-400">{data.description}</p>
          <p className="text-3xl font-bold">{data.price}$</p>

          <button className="rounded-xl font-bold text-white bg-orange-900 p-4">
            Buy
          </button>
        </div>
      </div>
    </main>
  );
}
