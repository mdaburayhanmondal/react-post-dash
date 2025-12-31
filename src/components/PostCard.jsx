import React from 'react';

const PostCard = ({ post }) => {
  return (
    <li className="flex flex-col gap-y-2 items-center text-center p-4 bg-white rounded-xl hover:shadow-lg duration-300 ease-in group">
      <p
        className={`bg-slate-100 text-slate-500 px-2 py-1 rounded-lg italic font-extralight text-xs group-hover:scale-110 duration-300 ease-in`}
      >
        Post no: {post.id}
      </p>
      <h1 className="text-lg text-slate-900 font-bold p-2 rounded-xl group-hover:scale-105 delay-150 duration-300 ease-in">
        {post.title}
      </h1>
      <p className="text-slate-600 font-light p-2 rounded-xl group-hover:scale-105 delay-300 duration-300 ease-in">
        {post.body}
      </p>
    </li>
  );
};

export default PostCard;
