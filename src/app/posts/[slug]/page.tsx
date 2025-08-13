import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
import type { Post } from "@/types/post";

// 임시 데이터
const posts: Post[] = [
  {
    id: "1",
    title: "The Future of Web Development",
    content: `
      <h2>Introduction</h2>
      <p>Web development is constantly evolving, with new technologies and frameworks emerging regularly. In this article, we'll explore the latest trends and what the future holds for web developers.</p>
      
      <h2>Current Trends</h2>
      <p>Some of the most significant trends in web development include:</p>
      <ul>
        <li>Serverless Architecture</li>
        <li>Progressive Web Apps</li>
        <li>WebAssembly</li>
        <li>AI Integration</li>
      </ul>
      
      <h2>Future Predictions</h2>
      <p>The future of web development looks promising, with several exciting developments on the horizon...</p>
    `,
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

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-8">
      {/* Featured Image */}
      <div className="relative h-[400px] rounded-xl overflow-hidden mb-8">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Post Header */}
      <header className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm">
            {post.category}
          </span>
          <div className="flex items-center text-gray-500">
            <CalendarIcon className="h-4 w-4 mr-2" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center text-gray-500">
            <ClockIcon className="h-4 w-4 mr-2" />
            <span>{post.readingTime} min read</span>
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <div className="flex items-center space-x-4">
          <div className="relative w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-semibold">{post.author.name}</p>
            <p className="text-sm text-gray-500">Author</p>
          </div>
        </div>
      </header>

      {/* Post Content */}
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags */}
      <div className="mt-8 pt-8 border-t">
        <h3 className="text-lg font-semibold mb-4">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
