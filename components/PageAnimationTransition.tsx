"use client";

import { motion } from "framer-motion";

const PageAnimationTransition = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	return (
		<>
			{children}
			<motion.div
				className="fixed left-0 top-0 w-full h-screen bg-black origin-bottom z-50"
				initial={{ scaleY: 0 }}
				animate={{ scaleY: 0 }}
				exit={{ scaleY: 1 }}
				transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
			/>
			<motion.div
				className="fixed left-0 top-0 w-full h-screen bg-black origin-top z-40"
				initial={{ scaleY: 1 }}
				animate={{ scaleY: 0 }}
				exit={{ scaleY: 0 }}
				transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
			/>
		</>
	);
};

export default PageAnimationTransition;
