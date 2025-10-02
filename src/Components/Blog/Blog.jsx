import { CiBookmark } from "react-icons/ci";
import { FaBookmark } from "react-icons/fa";

const Blog = ({ blog, handleBookmark, isBookmarked, handleRead, isRead }) => {
  const {
    cover,
    title,
    author,
    posted_date,
    reading_time,
    author_img,
    description,
    hashtags,

  } = blog || {};



  return (
    <div className="m-4">
      <div
        className={`card w-96 rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl 
          ${isRead ? "bg-gradient-to-br from-blue-900 to-blue-700 text-white" : "bg-white"}
        `}
      >
        <figure>
          <img src={cover} alt={title} className="w-full h-52 object-cover" />
        </figure>

        <div className="card-body flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                className="w-10 h-10 rounded-full border border-gray-300"
                src={author_img}
                alt={author}
              />
              <div className="text-sm">
                <span className="block text-gray-900">
                  Author: <span className="font-medium text-black">{author}</span>
                </span>
              </div>
            </div>

            <button
              onClick={() => handleBookmark(blog)} 
              className="text-xl cursor-pointer"
            >
              {isBookmarked ? (
                <FaBookmark className="text-blue-600" />
              ) : (
                <CiBookmark className="text-gray-600 hover:text-blue-600" />
              )}
            </button>
          </div>

          <h2 className="text-lg font-semibold text-black leading-snug">{title}</h2>

          <p className={`text-sm line-clamp-3 ${isRead ? "text-gray-200" : "text-gray-600"}`}>{description}</p>

          <div className="flex flex-wrap gap-2 mt-2">
            {hashtags?.map((tag, index) => (
              <span key={index} className="px-3 py-1 rounded-full text-xs bg-gray-300 text-gray-700">
                #{tag}
              </span>
            ))}
          </div>

          <div className={`flex justify-between items-center text-sm mt-2 ${isRead ? "text-gray-200" : "text-gray-600"}`}>
            <span>Date: {posted_date}</span>
            {reading_time && <span>⏱ {reading_time} min read</span>}
          </div>


          <div className="card-actions justify-end mt-3">
            <button
              onClick={() => handleRead(blog)}
              className={`px-4 py-2 rounded-lg font-medium 
                ${isRead ? "bg-white text-blue-900" : "bg-blue-600 text-white"}
              `}
            >
              {isRead ? "Mark as Unread" : "Mark as Read"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
