"use client";

import {
	motion,
	useMotionValueEvent,
	useScroll,
	useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

const Scroll = () => {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});
	useMotionValueEvent(scrollYProgress, "change", (latest) =>
		console.log(latest)
	);

	const background = useTransform(
		scrollYProgress,
		[0, 1],
		["rgb(0, 255, 0)", "rgb(255, 0, 255)"]
	);

	const rotate = useTransform(scrollYProgress, [0, 1], ["0deg", "360deg"]);
	const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1.5]);
	const x = useTransform(scrollYProgress, [0, 1], [-500, 500]);

	useEffect(() => {
		console.log("Color: ", background);
	}, [background]);
	return (
		<div
			className="h-[calc(2*120vh)] flex items-center justify-center w-full"
			style={{
				background: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke-width='2' stroke='%2318181b'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
			}}
		>
			<motion.div
				className="h-50 w-50"
				ref={ref}
				style={{ background, rotate, scale, x }}
			></motion.div>
		</div>
	);
};
export default Scroll;
