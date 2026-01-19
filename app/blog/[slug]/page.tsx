import { blogPosts } from "../../data/blog";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

interface Params {
  slug: string;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.slug === slug);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div className="container mx-auto">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 h-screen mt-20 bg-white rounded-3xl shadow-lg">
        <Link
          href="/blog"
          className="text-pink-500 hover:underline font-medium"
        >
          ← Back to Blog
        </Link>

        <h1 className="text-3xl font-bold mb-4 text-rose-800">{post.title}</h1>

        <p className="text-pink-500 text-sm mb-6">{post.date}</p>

        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
}
