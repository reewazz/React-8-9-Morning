const fallbackImage =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80";

const BlogCard = ({ blog }) => {
  const blogImage =
    blog.image && blog.image !== "string" ? blog.image : fallbackImage;

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-60 w-full">
        <img
          src={blogImage}
          alt={blog.title}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />

        {blog.category && (
          <div className="absolute left-3 top-3 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-white">
            {blog.category.title}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 p-5">
        <h2 className="text-2xl font-bold text-gray-900">{blog.title}</h2>

        <p className="text-gray-600">
          {blog.description || "No description available."}
        </p>

        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
          <span className="font-medium text-gray-700">
            Author: {blog.author || "Unknown"}
          </span>

          <span className="font-semibold text-gray-700">
            Likes: {blog.likes || 0}
          </span>
        </div>

        {blog.category && (
          <div>
            <span
              className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                blog.category.status
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {blog.category.status ? "Active" : "Inactive"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCard;