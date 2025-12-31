import React, { useEffect, useRef, useState } from 'react';
import PostCard from './components/PostCard';

const App = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // const searchRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  // Sorting
  const [isDescending, setIsDescending] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error('Failed to fetch posts.');
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // const handleSearch = () => {
  //   const query = searchRef.current.value;
  //   setSearchTerm(query);
  //   searchRef.current.focus();
  // };

  const filteredPosts = posts
    .filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice()
    .sort((a, b) => {
      return isDescending ? b.id - a.id : a.id - b.id;
    });

  return (
    <div className="max-w-3xl h-full mx-auto flex flex-col items-center justify-center bg-slate-50 p-4">
      <h1 className="text-xl font-semibold italic tracking-wider py-4">
        -- Post Dash --
      </h1>
      {isLoading && <p>Fetching posts...</p>}
      {error && <p>{error}</p>}
      <div className="w-full flex py-4 justify-between items-center gap-x-2">
        <input
          className="bg-white w-full px-3 py-2 rounded outline-0 shadow duration-300 ease-in"
          type="text"
          placeholder="Search posts..."
          // ref={searchRef}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {/* Search Button */}
        {/* <button
          className="bg-slate-200 p-2 text-center rounded-lg cursor-pointer hover:shadow duration-300 ease-in"
          // onClick={handleSearch}
        >
          🔍
        </button> */}
        {/* Sort Button */}
        <button
          className="whitespace-nowrap bg-slate-300 p-2 rounded cursor-pointer hover:shadow duration-300 ease-in"
          onClick={() => setIsDescending(!isDescending)}
        >
          {isDescending ? 'Sort: Newest' : 'Sort: Oldest'}
        </button>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 md:gap-x-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <p className="col-span-full text-center py-10 text-slate-400 italic">
            No posts found matching "{searchTerm}" 🔍
          </p>
        )}
      </ul>
    </div>
  );
};

export default App;
