import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
import type { Category } from "@/types/category";
import type { Post } from "@/types/post";

// 임시 데이터
const categories: Category[] = [
  {
    id: "1",
    name: "Technology",
    slug: "technology",
    description:
      "Latest news and articles about technology, programming, and digital innovation.",
    postCount: 15,
    imageUrl: "/placeholder.jpg",
  },
];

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

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const categoryPosts = posts.filter((post) => post.category === category.name);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Category Header */}
      <header className="mb-12">
        <div className="relative h-[300px] rounded-xl overflow-hidden mb-8">
          <Image
            src={category.imageUrl}
            alt={category.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">{category.name}</h1>
              <p className="text-xl">{category.description}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categoryPosts.map((post) => (
          <Link key={post.id} href={`/posts/${post.slug}`} className="group">
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
              <div className="relative h-48">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center text-gray-500">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    <span>{post.readingTime} min read</span>
                  </div>
                </div>
                <h2 className="text-xl font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 line-clamp-3">{post.excerpt}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* No Posts Message */}
      {categoryPosts.length === 0 && (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">No posts found</h2>
          <p className="text-gray-600">
            There are no posts in this category yet. Check back later!
          </p>
        </div>
      )}
    </div>
  );
}
