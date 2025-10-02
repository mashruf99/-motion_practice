import './App.css'
import Blogs from './Components/Blogs/Blogs.jsx'
import Lefts from './Components/Lefts/Lefts.jsx';
import Navbar from './Components/Navbar/Navbar.jsx'
import { useState, useEffect } from 'react';


function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [readBlogs, setReadBlogs] = useState([]);  
  const [readingTime, setReadingTime] = useState(0);

 
  const handleBookmark = (blog) => {
    if (bookmarks.includes(blog.id)) {
      setBookmarks(bookmarks.filter(id => id !== blog.id));
    } else {
      setBookmarks([...bookmarks, blog.id]); 
    }
  };
  

 const handleRead = (blog) => {
  if (readBlogs.includes(blog.id)) {
    setReadBlogs(readBlogs.filter(id => id !== blog.id)); 
    setReadingTime(prev => prev - blog.reading_time); 
  } else {
    setReadBlogs([...readBlogs, blog.id]); 
    setReadingTime(prev => prev + blog.reading_time);
  }
};

  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("blogs.json")
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="main-container flex">
        <div className="left-container w-[70%]">
          <Blogs 
            blogs={blogs}
            handleBookmark={handleBookmark}
            handleRead={handleRead}
            bookmarks={bookmarks}
            readBlogs={readBlogs}
            readingTime={readingTime}
          />
        </div>
        <div className="right-container w-[30%]">
          
          <Lefts bookmarks={bookmarks} blogs={blogs}  ></Lefts>
        </div>
      </div>
    </>
  )
}

export default App;
