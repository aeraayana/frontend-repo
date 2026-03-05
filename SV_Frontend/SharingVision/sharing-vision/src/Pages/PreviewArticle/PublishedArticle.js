import React from "react";
import Table from "../../Components/Table";
import Pagination from "../../Components/Pagination";
import './article-table.css';

const PublishedArticle = () => {
    const [articles, setArticles] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [page, setPage] = React.useState(1);
    const totalPages = 5;


    const columns = [
        { header: "Title", accessor: "title" },
        { header: "Content", accessor: "content" },
        { header: "Category", accessor: "category" },
        { 
            header: "Created Date", 
            accessor: "created_date", 
            render: (value) => (
                <div>{new Date(value).toUTCString()}</div>
            )  
        },
        { 
            header: "Updated Date", 
            accessor: "updated_date", 
            render: (value) => (
                <div>{new Date(value).toUTCString()}</div>
            ) 
        },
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

    return (
         <div>
            <div style={{
                fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
                fontSize: "24px",
                padding: "0.8rem 0.2rem",
                textAlign: "left",
                fontWeight: "600"
            }}>
                Published Articles
            </div>
            
                
            <Table columns={columns} data={articles.filter((article) => article.status === "Published")} />
            
            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
};

export default PublishedArticle;