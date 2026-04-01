import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../screens/Home';
import About from '../screens/About';
// import Services from '../screens/Services';
import Contact from '../screens/Contact';
import BookDesign from '../screens/BookDesign';
import Portfolio from '../screens/Portfolio';
import Layout from '../components/Layout/Layout';
import ScrollToTop from '../components/ScrollToTop/ScrollToTop';
import SuccessStories from '../screens/SuccessStories';
import ScrollToTopBtn from '../components/ScrollToTopBtn/ScrollToTopBtn';
import PortfolioDetails from '../screens/PortfolioDetails';
import NotFound from '../screens/NotFound';
import InnerServices from '../screens/InnerServices';

function AppRouter() {
    return (
        <Router>
            <ScrollToTop />
            <ScrollToTopBtn />
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/SuccessStories" element={<SuccessStories />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/services/:slug" element={<InnerServices />} />
                    <Route path="/bookdesign" element={<BookDesign />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/portfolio-details" element={<PortfolioDetails />} />
                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default AppRouter;