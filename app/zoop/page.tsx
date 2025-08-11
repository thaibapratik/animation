"use client";
import { motion } from "framer-motion";

export const Zoop = () => {
	return (
		<section className="h-screen grid place-content-center gap-2 bg-green-300 px-8 py-24 text-black">
			<FlipLink href="#">Twitter</FlipLink>
			<FlipLink href="#">Linkedin</FlipLink>
			<FlipLink href="#">Twitter</FlipLink>
			<FlipLink href="#">Linkedin</FlipLink>
		</section>
	);
};

// const FlipLink = ({ children, href }: { children: string; href: string }) => {
// 	return (
// 		<motion.a
// 			initial="initial"
// 			whileHover="hovered"
// 			href={href}
// 			className="relative block overflow-hidden whitespace-nowrap text-4xl font-black uppercase sm:text-7xl md:text-8xl lg:text-9xl"
// 		>
// 			<motion.div
// 				variants={{
// 					initial: { y: 0 },
// 					hovered: { y: "-100%" },
// 				}}
// 			>
// 				{children}
// 			</motion.div>
// 			{/* <motion.div className="absolute inset-0" variants={{}}>{children}</motion.div> */}
// 		</motion.a>
// 	);
// };

const FlipLink = ({ children, href }: { children: string; href: string }) => (
	<motion.a
		href={href}
		className="font-extrabold text-8xl uppercase overflow-hidden mb-2 whitespace-nowrap block relative"
		initial="initial"
		whileHover="hovered"
	>
		<motion.div
			variants={{
				initial: { y: 0 },
				hovered: { y: "-100%" },
			}}
			transition={{
				duration: 0.3,
				ease: "easeInOut",
			}}
		>
			{children}
		</motion.div>
		<motion.div
			className="absolute inset-0"
			variants={{
				initial: { y: "100%" },
				hovered: { y: 0 },
			}}
			transition={{
				duration: 0.3,
				ease: "easeInOut",
			}}
		>
			{children}
		</motion.div>
	</motion.a>
);

export default Zoop;
