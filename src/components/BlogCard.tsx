import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BlogPost } from "@/hooks/useBlogs";

interface BlogCardProps {
  blog: BlogPost;
}

const BlogCard = ({ blog }: BlogCardProps) => {
  // Array of stock images for blog cards
  const stockImages = [
    "photo-1461749280684-dccba630e2f6", // Monitor showing Java programming
    "photo-1487058792275-0ad4aaf24ca7", // Colorful software code
    "photo-1498050108023-c5249f4df085", // MacBook with code
    "photo-1470813740244-df37b8c1edcb", // Blue starry night
    "photo-1500375592092-40eb2168fd21", // Ocean wave
    "photo-1523712999610-f77fbcfc3843", // Forest with sunbeam
  ];

  // Select a random image based on the blog ID
  const selectedImage = stockImages[blog.Primary % stockImages.length];
  const imageUrl = `https://images.unsplash.com/${selectedImage}?w=400&h=250&fit=crop`;

  // Create excerpt from content (first 200 characters)
  const excerpt = blog.Content
    ? blog.Content.replace(/<[^>]*>/g, "").substring(0, 200) + "..."
    : "Read more about this topic...";

  // Format date
  const formatDate = (dateString: string) => {
    const [month, day, yearTime] = dateString.split("/");
    const [year, timeWithMeridiem] = yearTime.split(" ");
    let [time, meridiem] = timeWithMeridiem.match(/(\d+:\d+)(am|pm)/i).slice(1);

    let [hours, minutes] = time.split(":").map(Number);
    if (meridiem.toLowerCase() === "pm" && hours < 12) hours += 12;
    if (meridiem.toLowerCase() === "am" && hours === 12) hours = 0;

    const isoString = `${year}-${month.padStart(2, "0")}-${day.padStart(
      2,
      "0"
    )}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:00`;

    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-300">
      <Link to={`/blogs/${blog["SEO:Slug"]}`}>
        <div className="aspect-video overflow-hidden rounded-t-lg">
          <img
            src={imageUrl}
            alt={blog.Name || "Blog post image"}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardHeader className="pb-3">
          <h3 className="text-xl font-bold text-biddable-navy line-clamp-2 hover:text-biddable-navy-light">
            {blog.Name}
          </h3>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-gray-600 text-sm line-clamp-3 mb-4">{excerpt}</p>
          <time className="text-xs text-gray-500">
            {formatDate(blog["Created Time"])}
          </time>
        </CardContent>
      </Link>
    </Card>
  );
};

export default BlogCard;
