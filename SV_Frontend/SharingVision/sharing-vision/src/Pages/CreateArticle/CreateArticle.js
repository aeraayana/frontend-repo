import React, { useState } from "react";
import "./create-article.css";
import { useNavigate } from "react-router-dom";

const CreateArticle = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: ""
    });

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        });
    };

    const createArticle = async (status) => {
        try {
            const response = await fetch(`http://localhost:5186/article/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...formData,
                StatusId: status
            })
            });

            if (!response.ok) {
                throw new Error("Failed to update article");
            }

            const data = await response.json();
            if(data) navigate("/")
        } catch (error) {
            <div>Data failed to process!</div>
        }
    };

    return (
        <div className="form-page">

        <div style={{
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
            fontSize: "24px",
            padding: "0.8rem 0.2rem",
            textAlign: "left",
            fontWeight: "600"
        }}>
            Create Article
        </div>

        <form className="post-form">

            <div className="form-group">
            <label>Title</label>
            <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter post title"
            />
            </div>

            <div className="form-group">
            <label>Content</label>
            <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="6"
                placeholder="Write your content here..."
            />
            </div>

            <div className="form-group">
            <label>Category</label>
            <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Enter category"
            />
            </div>

            <div className="button-row">

            <button
                type="button"
                className="publish-btn"
                onClick={() => createArticle("publish")}
            >
                Publish
            </button>

            <button
                type="button"
                className="draft-btn"
                onClick={() => createArticle("draft")}
            >
                Draft
            </button>

            </div>

        </form>

        </div>
    );
};

export default CreateArticle;