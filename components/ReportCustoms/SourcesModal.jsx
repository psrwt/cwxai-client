'use client';

import React, { useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const SourcesModal = ({ isOpen, onClose, sources }) => {
    const { theme } = useTheme();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={fadeVariants}
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
                        onClick={onClose}
                        variants={fadeVariants}
                    />

                    {/* Modal box */}
                    <motion.div
                        className={`max-w-2xl w-full p-6 m-3 rounded-xl shadow-lg relative z-10
              ${theme === 'light' ? 'bg-white text-gray-900' : 'bg-zinc-900 text-white'}`}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                    >
                        <button
                            className="absolute top-3 right-4 text-sm text-gray-500 hover:text-red-500"
                            onClick={onClose}
                        >
                            ✕
                        </button>

                        <h2 className="text-xl font-semibold mb-4 text-center">Sources</h2>

                        {sources && sources.length > 0 ? (
                            <ul className="space-y-2 max-h-96 overflow-auto pr-2 thin-scrollbar">
                                {sources.map((url, index) => (
                                    <li className="flex gap-2 md:m-3 items-center" key={index}>
                                        <span className="flex-shrink-0 w-3 h-3 bg-violet-600 rounded-sm"></span>
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 text-sm underline-none break-all hover:text-blue-800"
                                        >
                                            {url}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No sources available.</p>
                        )}

                        {/* Inline style for custom scrollbar */}
                        <style>{`
              .thin-scrollbar {
                scrollbar-width: thin;
                scrollbar-color: #555 transparent; /* Firefox */
              }

              /* WebKit (Chrome, Edge, Safari) */
              .thin-scrollbar::-webkit-scrollbar {
                width: 6px;
              }

              .thin-scrollbar::-webkit-scrollbar-track {
                background: transparent;
              }

              .thin-scrollbar::-webkit-scrollbar-thumb {
                background-color: #666;
                border-radius: 10px;
                border: 2px solid transparent;
                background-clip: content-box;
                transition: background-color 0.2s ease-in-out;
              }

              .thin-scrollbar::-webkit-scrollbar-thumb:hover {
                background-color: #888;
              }

              /* Remove arrows completely */
              .thin-scrollbar::-webkit-scrollbar-button {
                width: 0;
                height: 0;
                display: none;
              }
            `}</style>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SourcesModal;
