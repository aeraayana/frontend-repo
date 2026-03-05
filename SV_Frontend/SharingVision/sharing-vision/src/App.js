import logo from './logo.svg';
import React from 'react';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HeaderTabs from './Components/Header';

import ArticleTable from './Pages/PreviewArticle/ArticleTable';
import CreateArticle from './Pages/CreateArticle/CreateArticle';
import EditArticle from './Pages/EditArticle/EditArticle';
import PublishedArticle from './Pages/PreviewArticle/PublishedArticle';

import './App.css';

function App() {
  
  return (
    <BrowserRouter>
      <HeaderTabs child={
        <Routes>
            <Route path='/' element={<ArticleTable />} />
            <Route path='/create-article' element={<CreateArticle />} />
            <Route path='/edit-article/:id' element={<EditArticle />} />
            <Route path='/published-article' element={<PublishedArticle />} />
        </Routes>
      }>
      </HeaderTabs>
    </BrowserRouter>
  );
}

export default App;
