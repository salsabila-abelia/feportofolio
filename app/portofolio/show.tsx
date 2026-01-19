"use client";

import Image from "next/image";
import Link from "next/link";
//import { arrayPorto, PortofolioItem } from "../data/portofolio";
//import { useSearchParams } from "next/navigation";
//import { use } from "react";
//import showPortofolio from "/.show";

type Porto = {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
};

type Props = {
  portofolios: Porto[];
  activeCategory: string | null;
};

export default function ShowPortofolio({ portofolios, activeCategory }: Props) {
  return (
    <main className="container mx-auto">
      <div
        className="group relative bg-white rounded-2xl shadow-md p-3
  mt-20
  transition duration-300 hover:shadow-xl hover:-translate-y-1"
      >
        <h2 className="text-3xl font-bold text-center text-rose-800">
          My Portofolio ✿
        </h2>
        {/* Category Filter */}
        <div className="mt-4 mb-8 flex justify-center space-x-6 font-medium">
          <Link
            href="/portofolio"
            className={`text-rose-700 hover:text-pink-500 ${
              !activeCategory ? "font-bold underline" : ""
            }`}
          >
            All
          </Link>
          <Link
            href="/portofolio?category=website"
            className={`text-soft-brown ${
              activeCategory === "website" ? "font-bold" : ""
            }`}
          >
            Web
          </Link>
          <Link
            href="/portofolio?category=mobile"
            className={`text-soft-brown ${
              activeCategory === "mobile" ? "font-bold" : ""
            }`}
          >
            Mobile
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {portofolios.map((porto) => (
            <div key={porto.id} className="group relative">
              <Link href={`/portofolio/${porto.id}`}>
                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                  <Image
                    alt={porto.name}
                    src={porto.image}
                    width={100}
                    height={100}
                    unoptimized
                    className="rounded-xl transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="group relative bg-white rounded-2xl shadow-md p-3 hover:shadow-xl transition">
                  <div>
                    <h3 className="text-sm font-semibold text-rose-800">
                      {porto.name}
                    </h3>
                    <p className="mt-1 text-sm text-pink-600">
                      {porto.description}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
