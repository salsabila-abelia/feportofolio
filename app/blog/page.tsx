import Link from "next/link";
import { blogPosts } from "../data/blog";

export default function BlogPage() {
  return (
    <main className="container mx-auto">
      <div
        className="border border-pink-300 bg-white p-6 rounded-2xl
mt-20
transition duration-300 hover:shadow-lg hover:-translate-y-1"
      >
        <h1 className="text-3xl font-bold mb-8 text-rose-800">My Hobby ✿</h1>
        <div className="grid gap-6 sm:grid-cols-2">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="border border-pink-600 p-4 rounded-lg"
            >
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-xl font-semibold text-rose-700 hover:underline">
                  {post.title}
                </h2>
              </Link>
              <p className="text-pink-500 text-sm font-medium">{post.date}</p>
              <p>{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
