import React, { useState, useRef } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import API_BASE_URL from "../config/api";

function Write() {
  const state = useLocation().state;
  const [title, setTitle] = useState(state?.post?.title || "");
  const [content, setContent] = useState(state?.post?.desc   || "");
  const [format, setFormat] = useState("normal");
  const [category, setCategory] = useState(state?.post?.cat || "Art");
  const [image, setImage] = useState(state?.post?.postImg || null);
  const contentRef = useRef(null);
  const navigate = useNavigate();
  // Modern formatting handlers using Selection API
  const applyFormat = (tag, styles = {}) => {
    const selection = window.getSelection();
    if (selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const selectedText = range.toString();
    
    if (selectedText) {
      const element = document.createElement(tag);
      Object.assign(element.style, styles);
      element.textContent = selectedText;
      range.deleteContents();
      range.insertNode(element);
      selection.removeAllRanges();
    }
  };

  const handleFormat = (command) => {
    switch (command) {
      case 'bold':
        applyFormat('strong');
        break;
      case 'italic':
        applyFormat('em');
        break;
      case 'underline':
        applyFormat('span', { textDecoration: 'underline' });
        break;
      case 'strikeThrough':
        applyFormat('span', { textDecoration: 'line-through' });
        break;
      case 'insertUnorderedList':
        insertList('ul');
        break;
      case 'insertOrderedList':
        insertList('ol');
        break;
    }
  };

  const insertList = (listType) => {
    const selection = window.getSelection();
    if (selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const list = document.createElement(listType);
    const listItem = document.createElement('li');
    listItem.textContent = 'List item';
    list.appendChild(listItem);
    
    range.insertNode(list);
    selection.removeAllRanges();
  };

  const handleFormatBlock = (e) => {
    setFormat(e.target.value);
    const selection = window.getSelection();
    if (selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const selectedText = range.toString() || 'Heading text';
    
    if (e.target.value !== 'normal') {
      const element = document.createElement(e.target.value);
      element.textContent = selectedText;
      range.deleteContents();
      range.insertNode(element);
    }
    selection.removeAllRanges();
  };

  const handleLink = () => {
    const url = prompt("Enter the URL");
    if (url) {
      const selection = window.getSelection();
      if (selection.rangeCount === 0) return;
      
      const range = selection.getRangeAt(0);
      const selectedText = range.toString() || url;
      const link = document.createElement('a');
      link.href = url;
      link.textContent = selectedText;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      range.deleteContents();
      range.insertNode(link);
      selection.removeAllRanges();
    }
  };

  const handleImageUpload = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) return;
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post(`${API_BASE_URL}/api/upload`, formData);
      
      // Cloudinary returns an object with url and publicId
      setImage(res.data.url);
      return res.data;
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload image. Please try again.");
    }
  };

  const handleContentInput = (e) => {
    setContent(e.currentTarget.innerHTML);
    console.log("Content updated:", e.currentTarget.innerHTML);
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    // Validation
    if (!title.trim()) {
      alert("Please enter a title");
      return;
    }
    if (!content.trim()) {
      alert("Please enter some content");
      return;
    }
    const postData = {
      title: title.trim(), 
      desc: content, 
      cat: category, 
      img: image
    };

    try {
      if (state?.post) {
        // update
        await axios.put(
          `${API_BASE_URL}/api/posts/${state.postId}`,
          postData,
          { withCredentials: true }
        );
        navigate(`/post/${state.postId}`);
      } else {
        // create
        const res = await axios.post(
          `${API_BASE_URL}/api/posts`,
          postData,
          { withCredentials: true }
        );
        navigate(`/post/${res.data.insertId || ""}`);  
      }
    } catch (err) {
      console.error("Error creating/updating post:", err.response?.data || err.message);
    }
  };

  return (
    <div className="write-container" style={{
      display: "flex",
      gap: "32px",
      alignItems: "flex-start",
      width: "100%",
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "32px 0"
    }}>
      {/* Main Editor (Left) */}
      <div className="main-editor" style={{
        flex: 1,
        background: "#fff",
        borderRadius: "8px",
        boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
        padding: "32px 28px",
        minWidth: 0
      }}>
        {/* Title Input */}
        <input
          type="text"
          className="post-title-input"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{
            width: "100%",
            fontSize: "2rem",
            fontWeight: 600,
            border: "none",
            outline: "none",
            marginBottom: "18px",
            background: "transparent"
          }}
        />

        {/* Toolbar */}
        <div className="editor-toolbar" style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "10px",
          flexWrap: "wrap"
        }}>
          {/* Format dropdown */}
          <select
            value={format}
            onChange={handleFormatBlock}
            style={{
              padding: "4px 8px",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          >
            <option value="normal">Normal</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="blockquote">Blockquote</option>
          </select>
          {/* Bold */}
          <button type="button" title="Bold"
            onClick={() => handleFormat("bold")}
            style={{ fontWeight: "bold" }}
          >B</button>
          {/* Italic */}
          <button type="button" title="Italic"
            onClick={() => handleFormat("italic")}
            style={{ fontStyle: "italic" }}
          >I</button>
          {/* Underline */}
          <button type="button" title="Underline"
            onClick={() => handleFormat("underline")}
            style={{ textDecoration: "underline" }}
          >U</button>
          {/* Strikethrough */}
          <button type="button" title="Strikethrough"
            onClick={() => handleFormat("strikeThrough")}
            style={{ textDecoration: "line-through" }}
          >S</button>
          {/* Link */}
          <button type="button" title="Insert Link"
            onClick={handleLink}
            style={{ fontWeight: "bold" }}
          >🔗</button>
          {/* Bullet List */}
          <button type="button" title="Bullet List"
            onClick={() => handleFormat("insertUnorderedList")}
          >• List</button>
          {/* Numbered List */}
          <button type="button" title="Numbered List"
            onClick={() => handleFormat("insertOrderedList")}
          >1. List</button>
        </div>

        {/* Rich Text Editor */}
        <div
          className="content-editor"
          ref={contentRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleContentInput}
          dangerouslySetInnerHTML={{ __html: content }}
          style={{
            minHeight: "260px",
            border: "1px solid #e0e0e0",
            borderRadius: "6px",
            padding: "16px",
            fontSize: "1.1rem",
            outline: "none",
            background: "#fafbfc"
          }}
          placeholder="Write your post content here..."
        >
          {/* Initial content is empty */}
        </div>
      </div>

      {/* Sidebar (Right) */}
      <div className="sidebar" style={{
        width: "340px",
        minWidth: "260px",
        display: "flex",
        flexDirection: "column",
        gap: "28px"
      }}>
        {/* Publish Panel */}
        <div className="publish-panel" style={{
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          padding: "22px 20px 18px 20px",
          marginBottom: "12px"
        }}>
          <h3 style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "12px" }}>Publish</h3>
          <div style={{ marginBottom: "10px", fontSize: "0.98rem" }}>
          </div>
          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="upload-image"
              style={{
                color: "#008080",
                cursor: "pointer",
                textDecoration: "underline",
                fontWeight: 500
              }}
            >
              {image ? "Image Selected" : "Upload Image"}
            </label>
            <input
              id="upload-image"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageUpload}
            />
            {image && (
              <div style={{ marginTop: "8px" }}>
                <img 
                  src={image}
                  alt="Preview"
                  style={{
                    width: "100%",
                    maxWidth: "200px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    border: "1px solid #e0e0e0"
                  }}
                />
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              onClick={handleEdit}
              style={{
                flex: 1,
                padding: "8px 0",
                background: "#f3f3f3",
                color: "#333",
                border: "1px solid #ccc",
                borderRadius: "5px",
                fontWeight: 500,
                cursor: "pointer"
              }}
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleEdit}
              style={{
                flex: 1,
                padding: "8px 0",
                background: "#1db954",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 1px 4px rgba(30,185,84,0.08)"
              }}
            >
              Post
            </button>
          </div>
        </div>

        {/* Category Panel */}
        <div className="category-panel" style={{
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          padding: "22px 20px 18px 20px"
        }}>
          <div style={{ fontWeight: 600, fontSize: "1.1rem", marginBottom: "12px" }}>Category</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {["Art", "Science", "Technology", "Cinema", "Design", "Food"].map(cat => (
              <label key={cat} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "1rem" }}>
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={category === cat}
                  onChange={() => setCategory(cat)}
                  style={{ accentColor: "#008080" }}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Write;