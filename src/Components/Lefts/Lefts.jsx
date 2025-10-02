import React from 'react';
import Left from '../Left/Left';
import { AnimatePresence } from 'framer-motion';

const Lefts = ({ bookmarks, blogs }) => {
  const bookmarkedBlogs = Array.isArray(blogs)
    ? blogs.filter(blog => bookmarks.includes(blog.id))
    : [];

  return (
    <div className="m-4 mt-10 ml-20 p-4 border rounded-lg shadow-lg">
      <h3 className="font-bold mb-3">
        Bookmarked Blogs: {bookmarkedBlogs.length}
      </h3>

      <div className="space-y-2">
        <AnimatePresence>
          {bookmarkedBlogs.length > 0 ? (
            bookmarkedBlogs.map(blog => (
              <Left key={blog.id} blog={blog} />
            ))
          ) : (
            <p className="text-gray-500">No blogs bookmarked yet.</p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Lefts;
