"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const API = "https://dummyjson.com/products/category/smartphones";

  const [phones, setPhones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllPhones = async () => {
      try {
        const response = await fetch(API);
        const data = await response.json();

        setPhones(data.products);
      } catch (error) {
        console.error("Error fetching phones:", error);
      } finally {
        setLoading(false);
      }
    };

    getAllPhones();
  }, []);

  return (
    <main className="min-h-screen bg-slate-900 px-6 py-10">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-white">📱 Phones</h1>
          <p className="mt-2 text-lg font-semibold text-slate-400">
            {phones.length} phones available
          </p>
        </div>

        {loading ? (
          <p className="text-center text-white">Loading phones...</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {phones.map((phone) => (
              <Link
                key={phone.id}
                href={`/phones/${phone.id}`}
                className="group rounded-xl bg-slate-800 p-5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-slate-700"
              >
                <img
                  src={phone.thumbnail}
                  alt={phone.title}
                  className="h-40 w-full object-contain"
                />

                <div className="mt-4">
                  <p className="font-bold text-white transition-colors group-hover:text-blue-400">
                    {phone.title}
                  </p>

                  <p className="mt-2 font-semibold text-slate-400">
                    ${phone.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
