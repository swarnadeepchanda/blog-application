
import React, { useEffect, useState } from "react";
import axios from "axios";

import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";

import "./App.css";

const API_URL = "http://localhost:5000/blogs";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ - Fetch all blogs
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setBlogs(response.data);
    } catch (err) {
      setError("Failed to fetch blogs. Please check the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // CREATE - Add new blog
  const addBlog = async (blogData) => {
    try {
      const response = await axios.post(API_URL, blogData);

      setBlogs((prev) => [...prev, response.data]);
    } catch (err) {
      setError("Failed to add blog.");
      throw err;
    }
  };

  // UPDATE - Edit existing blog
  const updateBlog = async (id, blogData) => {
    try {
      const response = await axios.put(
        `${API_URL}/${id}`,
        blogData
      );

      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === id ? response.data : blog
        )
      );

      setEditingBlog(null);
    } catch (err) {
      setError("Failed to update blog.");
      throw err;
    }
  };

  // DELETE - Remove blog
  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);

      setBlogs((prev) =>
        prev.filter((blog) => blog.id !== id)
      );
    } catch (err) {
      setError("Failed to delete blog.");
    }
  };

  // SEARCH - Search blog by keyword
  const filteredBlogs = blogs.filter((blog) => {
    const keyword = search.toLowerCase();

    return (
      blog.title.toLowerCase().includes(keyword) ||
      blog.content.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="app">
      <header>
        <h1>My Blog Application</h1>
        <p>Create, Read, Update and Delete Blogs</p>
      </header>

      <BlogForm
        addBlog={addBlog}
        updateBlog={updateBlog}
        editingBlog={editingBlog}
        cancelEdit={() => setEditingBlog(null)}
      />

      <div className="search-container">
        <input
          type="text"
          placeholder="Search blogs by keyword..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h2>All Blog Posts</h2>

      {loading && <h3>Loading blogs...</h3>}

      {error && (
        <div className="error">
          {error}
          <button onClick={fetchBlogs}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <BlogList
          blogs={filteredBlogs}
          onEdit={setEditingBlog}
          onDelete={deleteBlog}
        />
      )}
    </div>
  );
}

export default App;
