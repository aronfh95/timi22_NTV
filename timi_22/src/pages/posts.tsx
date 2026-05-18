import { useEffect, useState } from "react";
import type { Post } from "../types";

export default function PostsPage() {
  /// Margir póstar á einni síðu
  const [posts, setPosts] = useState<Post[] | []>([]);
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${pageSize}`,
        );
        const data: Post[] = await response.json();
        setPosts(data);
      } catch {
        setError("Villa kom upp!");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [page]);

  return (
    <div>
      <h1>Allir póstar</h1>
      {isLoading && (
        <div>
          <p>Hleð pósta...</p>
        </div>
      )}
      {error && (
        <div>
          <p>{error}</p>
        </div>
      )}
      {!error && !isLoading && (
        <div>
          {posts.map((post) => (
            <div>{post.id}</div>
          ))}
        </div>
      )}
    </div>
  );
}
