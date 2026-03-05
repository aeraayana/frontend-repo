import React, { useState } from "react";
import './header.css';
import PageWrapper from "../Wrapper/PageWrapper";
import { useNavigate } from "react-router-dom";

const HeaderTabs = ({ onTabChange, child }) => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(1);

    const tabs = [
        {
            id: 1,
            route: '/',
            tabName: "All Articles"
        }, 
        {   
            id: 2,
            route: '/create-article',
            tabName: "Create Article"
        }, 
        {   
            id: 3,
            route: '/published-article',
            tabName: "Published Articles"
        }
    ];

    const handleClick = (tab) => {
        setActiveTab(tab.id);
        navigate(`${tab.route}`)
        if (onTabChange) onTabChange(tab);
    };

    return (
        <PageWrapper>
            <div className="card">
                <div className="header-tabs">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
                        onClick={() => handleClick(tab)}
                    >
                    {tab.tabName}
                    </button>
                ))}
                </div>
                
                {child}
            </div>
        </PageWrapper>
    );
};

export default HeaderTabs;