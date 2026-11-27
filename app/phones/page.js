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
        console.log(data.products);

        setPhones(data.products);
      } catch (error) {
        console.error("Error fetching phones:", error);
      }
    };
    setLoading(false);
    getAllPhones();
    console.log(phones);
  }, []);

  return (
    <div className="flex flex-col mt-6 bg-slate-100 p-5">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold">📱 Phones</h1>
        <p className="text-xl font-semibold">
          {phones.length} phones available
        </p>
      </div>

      {loading ? (
        <p>Loading phones...</p>
      ) : (
        <div key={phones.id} className="grid grid-cols-4 gap-5">
          {phones.map((phone) => (
            <Link key={phone.id} href={`/phones/${phone.id}`}>
              <div className="p-5 flex flex-col bg-white rounded-lg shadow">
                <img
                  src={phone.thumbnail}
                  className="w-full h-40 object-contain"
                />

                <p className="font-bold">{phone.title}</p>
                <p className="text-gray-400 font-semibold">${phone.price}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
