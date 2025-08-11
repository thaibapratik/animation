"use client";

import { motion } from "framer-motion";

const HeadingStaggering = ({ text }: { text: string }) => {
	const containerVariants = {
		initial: {},
		animate: {
			transition: {
				staggerChildren: 0.08,
				duration: 1,
			},
		},
	};

	const childrenVariants = {
		initial: {
			filter: "blur(20px)",
			opacity: 0,
		},
		animate: {
			filter: "blur(0px)",
			opacity: 1,
			transition: {
				duration: 1,
				ease: "easeInOut",
			},
		},
	};

	return (
		<motion.div
			className="flex flex-col bg-green-300 text-black items-center"
			initial="initial"
			animate="animate"
		>
			<motion.div
				className="flex tracking-widest"
				variants={containerVariants}
			>
				{text.split("").map((letter, index) => (
					<motion.div
						key={index}
						className="uppercase font-inter font-medium text-9xl"
						variants={childrenVariants}
					>
						{letter}
					</motion.div>
				))}
			</motion.div>
		</motion.div>
	);
};

export default HeadingStaggering;
