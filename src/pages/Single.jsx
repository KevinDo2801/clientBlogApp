import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Edit from "../img/edit.png";
import Delete from "../img/delete.png";
import axios from "axios";
import moment from "moment";
import { AuthContext } from "../context/authContext";
import userUndefined from "../img/userUndefine.jpg";
import Menu from "../components/Menu";
import API_BASE_URL from "../config/api";

function Single() {
  // Main post data
  // const post = {
  //   id: 1,
  //   title: "Lorem ipsum dolor sit amet consectetur adipisicing elit",
  //   desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, quas. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, quas. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, quas.",
  //   img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  //   user: {
  //     name: "Kevin",
  //     profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
  //   },
  //   date: "Posted 2 days ago",
  //   tags: ["Technology", "Design"]
  // };

  // Dummy suggested posts
  // const suggestedPosts = [
  //   {
  //     id: 2,
  //     title: "The Future of Technology: AI and Beyond",
  //     img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=300&q=80",
  //   },
  //   {
  //     id: 3,
  //     title: "A Journey Through Culinary Delights",
  //     img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=300&q=80",
  //   },
  //   {
  //     id: 4,
  //     title: "Discover the Art of Mindful Living",
  //     img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=300&q=80",
  //   }
  // ];

  const location = useLocation();

  const [post, setPost] = useState(null);
  const postId = location.pathname.split("/")[2];

  const currentUser = useContext(AuthContext).currentUser;
  const navigate = useNavigate();
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/posts/${postId}`);
        setPost(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPost();
  }, [postId]);

  // Show loading state while post is being fetched
  if (!post) {
    return (
      <div className="single">
        <div className="single-container">
          <div className="loading">Loading...</div>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/api/posts/${postId}`, {
        withCredentials: true,
      });
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="single">
      <div className="single-container">
        {/* Main Content Area (Left Column) */}
        <div className="main-content">
          {/* Header Image (Hero Section) */}
          <div className="hero-image">
            <img src={post.postImg} alt="post" />
          </div>

          {/* Author Info Row */}
            <div className="author-info">
              <img
                src={post.userImg? post.userImg : userUndefined}
                alt={post.username}
                className="author-avatar"
              />
              <div className="author-details">
                <span className="author-name">{post.username}</span>
                <span className="post-date">Posted {moment(post.date).fromNow()}</span>
              </div>
              <div className="post-tags">
                {post.tags?.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
              {post.uid === currentUser?.id && (
                <div className="action-buttons">
                  <Link to={`/edit/${postId}`} state={{post, postId}}>
                    <button>
                      <img src={Edit} alt="Edit" />
                    </button>
                  </Link>
                  <button
                    onClick={handleDelete}
                  >
                    <img src={Delete} alt="Delete" />
                  </button>
                </div>
              )}
            </div>
          {/* Post Title */}
          <h1 className="post-title">{post.title}</h1>

          {/* Post Body */}
          <div className="post-body">
            <p>{post.desc}</p>
          </div>
        </div>

        {/* Sidebar (Right Column) */}
        <div className="sidebar">
          <Menu cat={post.cat} />
        </div>
      </div>
    </div>
  );
}

export default Single;