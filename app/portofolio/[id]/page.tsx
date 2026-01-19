import Link from "next/link";
import Image from "next/image";
import { arrayPorto } from "../../data/portofolio";

type Params = {
  id: string;
};

export default async function ProjectDetail({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const porto = arrayPorto.find((p) => p.id === parseInt(id));

  if (!porto) return <div>Project not found</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 mt-20 bg-white rounded-3xl shadow-lg">
        <Link
          href="/portofolio"
          className="text-pink-500 hover:underline font-medium"
        >
          ← Back to Portfolio
        </Link>

        <p className="font-semibold text-sm text-soft-brown">
          {porto.category}
        </p>
        <h1 className="text-3xl font-bold text-rose-800 mb-4">{porto.name}</h1>

        <p className="mb-6 text-pink-700">{porto.description}</p>

        <Image
          alt={porto.name}
          src={porto.image}
          width={500}
          height={50}
          className=""
          unoptimized
        />
      </div>
    </div>
  );
}
