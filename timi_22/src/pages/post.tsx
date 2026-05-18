import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Post, Comment } from "../types";
import "../index.css";
export default function PostPage() {
  /// Einn póstur á síðu
  const { postId } = useParams();
  const [post, setPost] = useState<Post | undefined>(undefined);
  const [comments, setComments] = useState<Comment[] | []>([]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const postResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}`,
        );
        const postData: Post = await postResponse.json();
        setPost(postData);
      } catch {
        console.error("Villa");
      } finally {
        /// hér væri setLoading í false eins og í posts
      }
    };

    const fetchComments = async () => {
      try {
        const commentsResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
        );
        const commentsData: Comment[] = await commentsResponse.json();
        setComments(commentsData);
      } catch {
        console.error("Villa");
      } finally {
        /// hér væri setLoading í false eins og í posts
      }
    };

    fetchPost();
    fetchComments();
  }, [postId]);

  return (
    <div>
      {post && (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
      {comments && (
        <div className="commentsContainer">
          {comments.map((comment) => (
            <div className="commentCard">
              <h5>{comment.name} </h5>
              <p style={{ fontSize: 8 }}>{comment.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
