import React, { useEffect } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({ handleBookmark, bookmarks, handleRead, readBlogs,readingTime }) => {
  const [blogs, setBlogs] = React.useState([]);

  useEffect(() => {
    fetch("blogs.json")
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div className='ml-20 mt-10'>
      <h1 className='text-2xl'>Available Blogs: {blogs.length}</h1>
      
      <h2>Read Time: {readingTime} minutes </h2>
      <div className="all-blogs grid grid-cols-2">
        {blogs.map(blog => (
          <Blog
            key={blog.id}
            blog={blog}
            handleBookmark={handleBookmark}
            handleRead={handleRead}
            isBookmarked={bookmarks.includes(blog.id)}
            isRead={readBlogs.includes(blog.id)}
            className="blog border-2 m-4 p-4 rounded-lg"
          />
        ))}
      </div>
    </div>
  );
};

export default Blogs;
