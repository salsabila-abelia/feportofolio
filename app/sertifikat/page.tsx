"use client";

import Image from "next/image";
import { useState } from "react";
import { sertifikatList } from "./data";

export default function SertifikatPage() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-pink-50 pt-32 px-4">
      <div className="mx-auto max-w-5xl">
        <div className="bg-white rounded-3xl shadow-lg p-10 animate-fade-in">
          <h1 className="text-3xl font-bold text-rose-700 mb-6">
            Sertifikat 🎀
          </h1>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {sertifikatList.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImage(item.image)}
                className="cursor-pointer group"
              >
                <div className="overflow-hidden rounded-2xl border border-pink-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={300}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 text-center text-rose-600 font-medium">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL ZOOM */}
      {activeImage && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setActiveImage(null)}
        >
          <div className="bg-white p-4 rounded-2xl max-w-3xl">
            <Image
              src={activeImage}
              alt="Sertifikat"
              width={800}
              height={600}
            />
          </div>
        </div>
      )}
    </div>
  );
}
