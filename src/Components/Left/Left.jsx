import React from 'react';
import { motion } from 'framer-motion';

const Left = ({ blog }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -50, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="flex items-center bg-white/70 backdrop-blur-md border border-gray-200 
                 rounded-xl shadow-md p-3 cursor-pointer
                 hover:scale-105 hover:shadow-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50
                 transition"
    >
      <img
        className="h-12 w-12 rounded-full mr-4 border-2 border-blue-500 shadow-sm"
        src={blog.cover}
        alt={blog.title}
      />

      <div className="overflow-hidden">
        <h2 className="font-semibold text-sm text-gray-900 relative group">
          {blog.title}
          <span className="block h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">by {blog.author}</p>
      </div>
    </motion.div>
  );
};

export default Left;
