import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { BeatLoader } from "react-spinners";
import { API_URL } from "../../api";

const SingleBlog = () => {
  const { mode, isAuthenticated } = useContext(Context);
  const { id } = useParams();
  const [blog, setBlog] = useState({});
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  useEffect(() => {
    // Published blogs are public. The login cookie is still sent so an author
    // can open their own drafts.
    const getSingleBlog = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const { data } = await axios.get(
          `${API_URL}/blog/singleblog/${id}`,
          { withCredentials: true }
        );
        setBlog(data.blog);
      } catch (error) {
        setBlog({});
        setNotFound(true);
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getSingleBlog();
  }, [id, isAuthenticated]);
  if (loading) {
    return <BeatLoader color="gray" size={30} style={{ padding: "200px 0" }} />;
  }
  if (notFound) {
    return (
      <article
        className={mode === "dark" ? "dark-bg singleBlog" : "light-bg singleBlog"}
      >
        <section className="container" style={{ textAlign: "center" }}>
          <h1>Blog not found</h1>
          <p>This blog may have been removed or is not published yet.</p>
          <Link to={"/blogs"}>Browse all blogs</Link>
        </section>
      </article>
    );
  }
  return (
    <article
      className={mode === "dark" ? "dark-bg singleBlog" : "light-bg singleBlog"}
    >
      {blog && (
        <section className="container">
          <div className="category">{blog.category}</div>
          <h1>{blog.title}</h1>
          <div className="writer_section">
            <div className="author">
              <img src={blog.authorAvatar} alt="author_avatar" />
              <p>{blog.authorName}</p>
            </div>
          </div>
          {blog && blog.mainImage && (
            <img
              src={blog.mainImage.url}
              alt="mainBlogImg"
              className="mainImg"
            />
          )}
          <p className="intro-text">{blog.intro}</p>
          <div className="sub-para">
            <h3>{blog.paraOneTitle}</h3>
            {blog && blog.paraOneImage && (
              <img src={blog.paraOneImage.url} alt="paraOneImg" />
            )}
            <p>{blog.paraOneDescription}</p>
          </div>
          <div className="sub-para">
            <h3>{blog.paraTwoTitle}</h3>
            {blog && blog.paraTwoImage && (
              <img src={blog.paraTwoImage.url} alt="paraTwoImg" />
            )}
            <p>{blog.paraTwoDescription}</p>
          </div>
          <div className="sub-para">
            <h3>{blog.paraThreeTitle}</h3>
            <p>{blog.paraThreeDescription}</p>
            {blog && blog.paraThreeImage && (
              <img src={blog.paraThreeImage.url} alt="paraThreeImg" />
            )}
          </div>
        </section>
      )}
    </article>
  );
};

export default SingleBlog;