import { useState, useEffect } from 'react';

function DataFetcher() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        if (isMounted) {
          setPosts(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="demo-section">
      <h2>useEffect: Data Fetcher</h2>
      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && (
        <ul className="list">
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DataFetcher;

