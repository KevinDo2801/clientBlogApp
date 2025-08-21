import React from "react";
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

function Home() {
  // Sample data for the three best blogs
  // const blogs = [
  //   {
  //     id: 1,
  //     title: "Discover the Art of Mindful Living",
  //     desc: "Explore how mindfulness can transform your daily life, reduce stress, and improve your overall well-being. Dive into practical tips and inspiring stories.",
  //     img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  //     link: "/post/1"
  //   },
  //   {
  //     id: 2,
  //     title: "The Future of Technology: AI and Beyond",
  //     desc: "Uncover the latest advancements in artificial intelligence and what they mean for the future. From smart homes to self-driving cars, see what's next.",
  //     img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80",
  //     link: "/post/2"
  //   },
  //   {
  //     id: 3,
  //     title: "A Journey Through Culinary Delights",
  //     desc: "Join us as we travel the world through food, discovering unique flavors, recipes, and the stories behind the dishes that bring people together.",
  //     img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
  //     link: "/post/3"
  //   }
  // ];
  const location = useLocation();
  const cat = location.search.split("=")[1];
  
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/posts${cat ? `?cat=${cat}` : ""}`);
        setBlogs(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchBlogs();
  }, [cat]);

  const [showCount, setShowCount] = useState(3);

  return (
    <div className="home">
      <div className="texts">
        <h1>Best Blogs</h1>
      </div>
      <div className="items">
        {blogs.length === 0 ? (
          <div className="no-blogs">No blogs available.</div>
        ) : (
          blogs.slice(0, showCount).map((blog, idx) => (
            <div
              className={`item ${idx % 2 === 1 ? "row-reverse" : "row"}`}
              key={blog.id || idx}
            >
              <div className="content">
                <Link to={`/post/${blog.id}`}>
                  <h3>{blog.title}</h3>
                </Link>
                <p>{blog.desc}</p>
                <Link to={`/post/${blog.id}`}>
                  <button>Read More</button>
                </Link>
              </div>
              <div className="image justify-end">
                <img src={blog.img} alt={blog.title} />
              </div>
            </div>
          ))
        )}
      </div>
      {/* Pagination for More Blogs */}
      {blogs.length > 3 && (
        <div className="more-blogs-btn">
          <button
            onClick={() => {
              setShowCount((prev) => prev + 3);
            }}
            style={{ marginTop: "20px" }}
          >
            More Blogs
          </button>
        </div>
      )}
    </div>
  );
}


export default Home;