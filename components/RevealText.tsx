import { motion } from "framer-motion";

const RevealText = ({
	children,
	cn,
	blur,
}: {
	children: string;
	cn: string;
	blur?: any;
}) => {
	return (
		<div className="h-fit w-fit overflow-y-hidden font-serif mb-2">
			<motion.h1
				className={`uppercase text-center relative ${cn}`}
				initial={{ y: "100%" }}
				animate={{ y: 0 }}
				transition={{ duration: 0.6, delay: 0.5 }}
				style={{ filter: blur }}
			>
				{children}
			</motion.h1>
		</div>
	);
};

export default RevealText;
