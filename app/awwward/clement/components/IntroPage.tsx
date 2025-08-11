"use client";

import { motion } from "framer-motion";

const containerVariants = {
	initial: {
		x: 0,
	},
	animate: {
		x: "-100%",
		transition: {
			delay: 1.3,
			duration: 1,
			ease: [0.59, 0, 0.43, 1],
			staggerChildren: 0.3,
		},
	},
};

const childVariants = {
	initial: {
		scale: 0.8,
		x: -100,
		opacity: 0,
	},
	animate: {
		scale: 1,
		x: 0,
		opacity: 1,
		transition: {
			duration: 0.6,
			// ease: [0.6, 0.01, -0.05, 0.95],
			ease: [0.22, 1, 0.36, 1],
		},
	},
};

const IntroPage = ({ setShowHomePage }: { setShowHomePage: Function }) => {
	return (
		<motion.div
			className="bg-black text-white h-screen w-full text-7xl grid grid-cols-3 grid-rows-3 gap-4 p-5 uppercase absolute z-20"
			variants={containerVariants}
			initial="initial"
			animate="animate"
			onAnimationComplete={() => setShowHomePage(true)}
		>
			<motion.h1
				className="row-start-1 row-end-2 origin-left"
				variants={childVariants}
			>
				james
			</motion.h1>

			<motion.h1
				className="row-start-2 col-start-2 col-end-4 self-center justify-self-start"
				variants={childVariants}
			>
				back-end
			</motion.h1>

			<motion.h1
				className="row-start-3 col-start-3 col-end-4 justify-self-end self-end"
				variants={childVariants}
			>
				developer
			</motion.h1>
		</motion.div>
	);
};

export default IntroPage;
