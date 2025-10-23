import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import AdminBlog from './pages/admin/AdminBlog';
import BlogForm from './pages/admin/BlogForm';
import Gallery from './pages/admin/Gallery';
import Contact from './pages/Contact'; 
import GalleryPage from './pages/Gallery';

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:id" element={<BlogPost />} />
    <Route path="/admin/blog" element={<AdminBlog />} />
    <Route path="/admin/blog/new" element={<BlogForm />} />
    <Route path="/admin/blog/edit/:id" element={<BlogForm />} />
    <Route path="/admin/gallery" element={<Gallery />} />
    <Route path="/gallery" element={<GalleryPage />} /> 
    <Route path="/contact" element={<Contact />} /> 
  </Routes>
);

export default App;
