'use client';
import { motion } from 'framer-motion';

export default function ChatLoadingScreen() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
            <div className="text-center px-8 max-w-md">

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 relative"
                >
                    {/* Chat bubbles */}
                    <div className="relative w-28 h-28 mx-auto">

                        <motion.div
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="absolute left-0 bottom-6 w-14 h-14 bg-indigo-500 rounded-tl-2xl rounded-tr-2xl rounded-bl-none rounded-br-2xl"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1, 0] }}
                                transition={{
                                    delay: 0.9,
                                    duration: 1.5,
                                    repeat: Infinity,
                                    repeatDelay: 1
                                }}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                                <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                                <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                            </motion.div>
                        </motion.div>

                        {/* Right chat bubble */}
                        <motion.div
                            initial={{ x: 10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className="absolute right-0 top-5 w-16 h-16 bg-emerald-500 rounded-tl-2xl rounded-tr-2xl rounded-br-none rounded-bl-2xl"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1, 0] }}
                                transition={{
                                    delay: 1.2,
                                    duration: 1.5,
                                    repeat: Infinity,
                                    repeatDelay: 1
                                }}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                                <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                                <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Text elements */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">
                        Preparing your chats
                    </h1>
                    <div className="h-1 w-16 bg-indigo-500 mx-auto rounded-full mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        Loading your conversations...
                    </p>
                </motion.div>

                {/* Animated dots */}
                <motion.div
                    className="flex justify-center space-x-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.3 }}
                >
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-3 h-3 bg-indigo-400 dark:bg-indigo-500 rounded-full"
                            animate={{
                                y: ["0%", "-100%", "0%"],
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: i * 0.2,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </motion.div>
            </div>
        </div>
    );
}