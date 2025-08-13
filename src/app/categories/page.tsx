import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types/category";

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
  {
    id: "2",
    name: "Lifestyle",
    slug: "lifestyle",
    description:
      "Tips and insights for living a better life, from health to personal development.",
    postCount: 12,
    imageUrl: "/placeholder.jpg",
  },
  {
    id: "3",
    name: "Marketing",
    slug: "marketing",
    description:
      "Digital marketing strategies, social media tips, and business growth insights.",
    postCount: 8,
    imageUrl: "/placeholder.jpg",
  },
  {
    id: "4",
    name: "Business",
    slug: "business",
    description:
      "Business news, entrepreneurship, and professional development resources.",
    postCount: 10,
    imageUrl: "/placeholder.jpg",
  },
];

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Categories</h1>
        <p className="text-xl text-gray-600">Explore our content by category</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group"
          >
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
              <div className="relative h-48">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-colors duration-300" />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2 group-hover:text-primary-500 transition-colors">
                  {category.name}
                </h2>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>{category.postCount} articles</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
