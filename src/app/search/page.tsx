import { notFound } from "next/navigation";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import type { Post } from "@/types/post";

// 임시 데이터
const posts: Post[] = [
  {
    id: "1",
    title: "The Future of Web Development",
    content: "Web development is constantly evolving...",
    excerpt:
      "Exploring the latest trends and technologies shaping the future of web development...",
    imageUrl: "/placeholder.jpg",
    author: {
      name: "John Doe",
      avatar: "/avatar.jpg",
    },
    date: "2024-03-15",
    category: "Technology",
    tags: ["Web Development", "Future", "Technology"],
    readingTime: 5,
    slug: "future-of-web-development",
  },
];

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q;

  if (!query) {
    notFound();
  }

  const searchResults = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.content.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Search Results</h1>
        <div className="flex items-center text-gray-600">
          <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
          <span>Searching for: "{query}"</span>
        </div>
      </header>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {searchResults.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">No results found</h2>
          <p className="text-gray-600">
            Try different keywords or check out our categories
          </p>
        </div>
      )}
    </div>
  );
}
