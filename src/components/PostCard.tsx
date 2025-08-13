import Image from "next/image";
import Link from "next/link";
import { CalendarIcon, UserIcon } from "@heroicons/react/24/outline";

interface PostCardProps {
  title: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  date: string;
  category: string;
  slug: string;
}

export default function PostCard({
  title,
  excerpt,
  imageUrl,
  author,
  date,
  category,
  slug,
}: PostCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
      <Link href={`/posts/${slug}`}>
        <div className="relative h-48">
          <Image src={imageUrl} alt={title} fill className="object-cover" />
          <div className="absolute top-4 left-4">
            <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm">
              {category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-2 line-clamp-2">{title}</h2>
          <p className="text-gray-600 mb-4 line-clamp-3">{excerpt}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <UserIcon className="h-4 w-4" />
              <span>{author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <CalendarIcon className="h-4 w-4" />
              <span>{date}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
