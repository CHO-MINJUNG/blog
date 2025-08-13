import Image from "next/image";
import PostCard from "@/components/PostCard";

// 임시 데이터
const featuredPosts = [
  {
    title: "The Future of Web Development",
    excerpt:
      "Exploring the latest trends and technologies shaping the future of web development...",
    imageUrl: "/placeholder.jpg",
    author: "John Doe",
    date: "2024-03-15",
    category: "Technology",
    slug: "future-of-web-development",
  },
  {
    title: "Sustainable Living Tips",
    excerpt:
      "Simple ways to reduce your environmental impact and live more sustainably...",
    imageUrl: "/placeholder.jpg",
    author: "Jane Smith",
    date: "2024-03-14",
    category: "Lifestyle",
    slug: "sustainable-living-tips",
  },
  {
    title: "Digital Marketing Strategies",
    excerpt:
      "Effective digital marketing strategies for small businesses in 2024...",
    imageUrl: "/placeholder.jpg",
    author: "Mike Johnson",
    date: "2024-03-13",
    category: "Marketing",
    slug: "digital-marketing-strategies",
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="relative h-[400px] rounded-xl overflow-hidden">
          <Image
            src="/hero-image.jpg"
            alt="Hero Image"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Welcome to Ncmaz Blog
              </h1>
              <p className="text-lg md:text-xl">
                Your source for the latest news, articles, and insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Featured Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Technology", "Lifestyle", "Marketing", "Business"].map(
            (category) => (
              <div
                key={category}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold">{category}</h3>
                <p className="text-gray-600 mt-2">
                  Explore {category} articles
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary-50 rounded-xl p-8 mb-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-gray-600 mb-6">
            Stay updated with our latest articles and news
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
