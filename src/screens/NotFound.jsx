import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import img404 from '../assets/404.png';
import { Button } from '../components/Button/Button';
import useSEO from '../hooks/useSEO';

const NotFound = () => {
    const navigate = useNavigate();

    useSEO({
        title: "404 - Page Not Found | Epic Story Publishing",
        description: "The page you're looking for doesn't exist. Return to Epic Story Publishing to explore our book writing and publishing services.",
        keywords: "404, page not found, epicenter publishing",
        canonical: "/404"
    });

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center bg-[#fff] -mt-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl w-full"
            >
                <img
                    src={img404}
                    alt="404 Not Found"
                    className="w-full max-w-md mx-auto"
                />
                <Button onClick={() => navigate('/')} >
                    Go Back Home
                </Button>
            </motion.div>
        </div>
    );
};

export default NotFound;
