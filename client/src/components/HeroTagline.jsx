import React from 'react'
import { motion } from "framer-motion";

const HeroTagline = () => {

    // Heading Letter Animation
    const sentence = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.1,
                staggerChildren: 0.03,
            }
        }
    };

    const letter = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    // Text fade reveal
    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    // Stagger List Items
    const listContainer = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const listItem = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <div className="h-full w-[70%] md:w-[60%] flex flex-col justify-center p-10
        text-white backdrop-blur-xl border-l border-white/10 hidden md:block">

            {/* Heading with letter-by-letter animation */}
            <motion.h1
                className="text-2xl md:text-3xl font-bold leading-tight mb-4"
                variants={sentence}
                initial="hidden"
                animate="visible"
            >
                {"Connect. Chat. ".split("").map((char, i) => (
                    <motion.span key={i} variants={letter}>
                        {char}
                    </motion.span>
                ))}

                <motion.span
                    className="text-blue-400"
                    variants={sentence}
                >
                    {" Instantly.".split("").map((char, i) => (
                        <motion.span key={i} variants={letter}>
                            {char}
                        </motion.span>
                    ))}
                </motion.span>
            </motion.h1>

            {/* Paragraph fade-up */}
            <motion.p
                className="text-sm md:text-md text-white/80 mb-6"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5, duration: 0.6 }}
            >
                Your conversations, faster, safer, and beautifully designed.
                Stay connected with the people who matter the most.
            </motion.p>

            {/* Feature list */}
            <motion.div
                className="flex flex-col gap-4 mt-3"
                variants={listContainer}
                initial="hidden"
                animate="visible"
            >
                {[
                    { color: "bg-blue-400", text: "Real-time messaging without delays" },
                    { color: "bg-green-400", text: "End-to-end secure communication" },
                    { color: "bg-purple-400", text: "Beautiful UI built for speed" },
                    { color: "bg-pink-400", text: "Stay online from any device" }
                ].map((item, idx) => (
                    <motion.div
                        key={idx}
                        variants={listItem}
                        className="flex items-center gap-3"
                    >
                        <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                        <p className="text-white/90 text-sm">{item.text}</p>
                    </motion.div>
                ))}
            </motion.div>

            {/* Quote with pulse reveal */}
            <motion.p
                className="mt-10 text-white/60 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.8, 1] }}
                transition={{ duration: 2 }}
            >
                “A smoother chat experience — crafted for you.”
            </motion.p>
        </div>
    );
};

export default HeroTagline;
