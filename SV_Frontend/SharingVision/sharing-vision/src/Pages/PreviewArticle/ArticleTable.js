import React from "react";
import Table from "../../Components/Table";
import Pagination from "../../Components/Pagination";
import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import './article-table.css'

const ArticleTable = () => {
    const [page, setPage] = React.useState(1);
    const [activeTab, setActiveTab] = React.useState({ id: 1, tabName: "Published" });
    const [articles, setArticles] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const navigate = useNavigate();
    const totalPages = 5;

    const tabs = [
        {
            id: 1,
            tabName: "Published"
        }, 
        {   
            id: 2,
            tabName: "Draft"
        }, 
        {   
            id: 3,
            tabName: "Trash"
        }
    ];

    React.useEffect(() => {
        fetch(`http://localhost:5184/article/${page}/${totalPages}`, {
            method: "GET"
        })
        .then((response) => response.json())
        .then((data) => {
            setArticles(data);
            setLoading(false);
        })
        .catch((error) => {
            console.error("Error fetching articles:", error);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <p>Loading articles...</p>;
    }

    const handleClick = (tab) => {
        console.log(articles);
        setActiveTab(tab);
    };

    const handleEdit = (row) => {
        localStorage.setItem("data", JSON.stringify(row));
        navigate(`/edit-article/${row.id}`)
    };

    const deleteArticle = async (id) => {
        try {
            const response = await fetch(`http://localhost:5186/article/${id}`, {
            method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Failed to delete article");
            }

            const data = await response.json();
            if (data) return <p>Data successfully erased!</p>
        } catch (error) { 
            return <p>Cannot find selected item!</p>
        }
    };

    const columns = [
        { header: "Title", accessor: "title" },
        { header: "Content", accessor: "content" },
        {
            header: "Actions",
            accessor: "actions",
            render: (_, row) => (
            <div className="table-actions">

                <Pencil
                    className="edit-btn"
                    onClick={() => handleEdit(row)}
                />

                <Trash2
                    className="delete-btn"
                    onClick={() => deleteArticle(row.id)}
                />
            </div>
            )
        }
    ];

    return (
        <div>
            <div style={{
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
                fontSize: "24px",
                padding: "0.8rem 0.2rem",
                textAlign: "left",
                fontWeight: "600"
            }}>
                Articles
            </div>
            
            <div>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-btn ${activeTab.id === tab.id ? "active" : ""}`}
                        onClick={() => handleClick(tab)}
                    >
                        {tab.tabName}
                    </button>
                ))}
                
                <Table columns={columns} data={articles.filter((article) => article.status === activeTab.tabName)} />
            </div>

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
};

export default ArticleTable;