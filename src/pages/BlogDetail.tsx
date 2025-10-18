import { useParams } from "react-router-dom";
import { useBlogBySlug } from "@/hooks/useBlogs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { useSEO, defaultSEOConfigs } from "@/hooks/useSEO";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: blog, isLoading, error } = useBlogBySlug(slug || "");

  // Create dynamic SEO config based on blog data
  const seoConfig = useSEO({
    title: blog?.Name || "Blog Post",
    description:
      blog?.["SEO:Description"] ||
      blog?.Content?.substring(0, 160) ||
      "Read our latest insights on public sector procurement and tender frameworks.",
    type: "article",
    publishedTime: blog?.Created,
    modifiedTime: blog?.Updated,
    section: "Blog",
    tags: blog?.Tags ? blog.Tags.split(",").map((tag) => tag.trim()) : [],
    ...defaultSEOConfigs.blogDetail,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <SEO {...seoConfig} />
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-64 w-full rounded-lg" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-white">
        <SEO {...seoConfig} />
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-8">
            <h1 className="text-2xl font-bold text-biddable-navy mb-4">
              Blog Post Not Found
            </h1>
            <p className="text-gray-600">
              The blog post you're looking for doesn't exist or has been moved.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Array of business/government-focused stock images (same as BlogCard)
  const stockImages = [
    "photo-1554224155-6726b3ff858f", // Modern office building with glass facade
    "photo-1556761175-5973dc0f32e7", // Business meeting with people in suits
    "photo-1560472354-b33ff0c44a43", // Government building with flags
    "photo-1559136555-9303baea8ebd", // Professional handshake in business setting
    "photo-1552664730-d307ca884978", // Team collaboration in modern office
    "photo-1553877522-43269d4ea984", // Government documents and paperwork
    "photo-1556760544-7403a3d23081", // Modern city skyline with government buildings
    "photo-1559136555-9303baea8ebd", // Professional business presentation
  ];

  const selectedImage = stockImages[blog.Primary % stockImages.length];
  const imageUrl = `https://images.unsplash.com/${selectedImage}?w=800&h=400&fit=crop&auto=format`;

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
    <div className="min-h-screen bg-white">
      <SEO {...seoConfig} />
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article>
          {/* Hero Image */}
          <div className="aspect-video overflow-hidden rounded-lg mb-8">
            <img
              src={imageUrl}
              alt={blog.Name || "Blog post image"}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Blog Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-biddable-navy mb-4">
              {blog.Name}
            </h1>
            <time className="text-gray-500 text-sm">
              Published on {formatDate(blog["Created Time"])}
            </time>
          </header>

          {/* Blog Content */}
          <div
            className="prose prose-lg max-w-none prose-headings:text-biddable-navy prose-headings:font-bold prose-a:text-biddable-navy prose-a:hover:text-biddable-navy-light"
            dangerouslySetInnerHTML={{ __html: blog.Content || "" }}
          />

          {/* Target Keyword (if available) */}
          {blog["Target Keyword"] && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Tags:</span>
                <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {blog["Target Keyword"]}
                </span>
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetail;
