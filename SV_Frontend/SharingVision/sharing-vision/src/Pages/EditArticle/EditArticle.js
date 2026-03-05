import React, { useState } from "react";
import "./edit-article.css";
import { useNavigate } from "react-router-dom";

const EditArticle = () => {
    const row = JSON.parse(localStorage.getItem("data"));
    const navigate = useNavigate();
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

    const updateArticle = async (status) => {
        try {
            const response = await fetch(`http://localhost:5186/article/${row.id}`, {
            method: "PUT",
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
            if(data) {
                navigate("/")
                localStorage.clear();
            }
        } catch (error) {
           return <div>Data failed to process!</div>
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
            Edit Article
        </div>

        <form className="post-form">

            <div className="form-group">
            <label>Title</label>
            <input
                type="text"
                name="title"
                placeholder={row.title}
                value={formData.title}
                onChange={handleChange}
            />
            </div>

            <div className="form-group">
            <label>Content</label>
            <textarea
                name="content"
                placeholder={row.content}
                value={formData.content}
                onChange={handleChange}
                rows="6"
            />
            </div>

            <div className="form-group">
            <label>Category</label>
            <input
                type="text"
                name="category"
                placeholder={row.category}
                value={formData.category}
                onChange={handleChange}
            />
            </div>

            <div className="button-row">

            <button
                type="button"
                className="publish-btn"
                onClick={() => updateArticle(2)}
            >
                Publish
            </button>

            <button
                type="button"
                className="draft-btn"
                onClick={() => updateArticle(1)}
            >
                Draft
            </button>

            </div>

        </form>

        </div>
    );
};

export default EditArticle;