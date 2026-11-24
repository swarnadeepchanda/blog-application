
import React, { useEffect, useState } from "react";

function BlogForm({ addBlog, updateBlog, editingBlog, cancelEdit }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingBlog) {
      setTitle(editingBlog.title);
      setContent(editingBlog.content);
      setImage(editingBlog.image || "");
      setVideo(editingBlog.video || "");
    }
  }, [editingBlog]);

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required!");
      return;
    }

    if (wordCount > 1000) {
      setError("Blog content cannot exceed 1000 words!");
      return;
    }

    const blogData = {
      title,
      content,
      image,
      video,
      createdAt: editingBlog
        ? editingBlog.createdAt
        : new Date().toISOString()
    };

    try {
      if (editingBlog) {
        await updateBlog(editingBlog.id, blogData);
      } else {
        await addBlog(blogData);
      }

      setTitle("");
      setContent("");
      setImage("");
      setVideo("");
      setError("");
    } catch {
      setError("Unable to save blog. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your blog content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="6"
        />

        <p className={wordCount > 1000 ? "error" : ""}>
          Word Count: {wordCount}/1000
        </p>

        <input
          type="text"
          placeholder="Image URL (Optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <input
          type="text"
          placeholder="Video URL (Optional)"
          value={video}
          onChange={(e) => setVideo(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          {editingBlog ? "Update Blog" : "Add Blog"}
        </button>

        {editingBlog && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default BlogForm;
