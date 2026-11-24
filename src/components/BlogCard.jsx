
import React from "react";

function BlogCard({ blog, onEdit, onDelete }) {
  return (
    <div className="blog-card">
      <h3>{blog.title}</h3>

      <p>{blog.content}</p>

      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-image"
        />
      )}

      {blog.video && (
        <video controls className="blog-video">
          <source src={blog.video} />
          Your browser does not support video.
        </video>
      )}

      <small>
        Created: {new Date(blog.createdAt).toLocaleDateString()}
      </small>

      <div className="actions">
        <button onClick={() => onEdit(blog)}>
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(blog.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BlogCard;
