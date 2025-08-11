"use client";

import RevealText from "@/components/RevealText";
import {
	AnimatePresence,
	motion,
	useMotionValueEvent,
	useScroll,
	useTransform,
} from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

const transition = { duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] };

const JamesBond = () => {
	const imageContainerRef = useRef(null);

	const { scrollYProgress: scrollYProgressText } = useScroll({
		target: imageContainerRef,
		offset: ["start center", "end start"],
	});
	const { scrollYProgress } = useScroll({
		target: imageContainerRef,
		offset: ["start end", "start 30%"],
	});
	const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
	const opacity = useTransform(scrollYProgress, [0, 1], [-5, 1]);

	const blur = useTransform(scrollYProgressText, [0, 1], [0, 10]);
	const blurFilter = useTransform(blur, (b) => `blur(${b}px)`);

	return (
		<>
			<motion.div exit={{ y: "100%" }}>
				<div className="h-[calc(100vh-5rem)] flex justify-end flex-col items-center">
					<div>
						<div className="flex w-full justify-between">
							<RevealText
								cn="text-[10px] px-10"
								blur={blurFilter}
							>
								Nepal
							</RevealText>
							<RevealText
								cn="text-[10px] px-10"
								blur={blurFilter}
							>
								IG: @bond_james
							</RevealText>
						</div>
						<RevealText cn="text-9xl" blur={blurFilter}>
							James Bond
						</RevealText>
					</div>
					<motion.div
						className="h-[18rem] w-fit overflow-hidden relative"
						initial={{
							height: 280,
							width: 240,
							y: "-83%",
						}}
						animate={{
							y: 0,
							height: "288",
							width: "100%",
						}}
						transition={transition}
					>
						<Link href={"/grid"}>
							<motion.img
								src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
								alt="girl"
								className="object-cover object-center h-full w-full"
								ref={imageContainerRef}
								style={{ scale }}
							/>
						</Link>
						<motion.div
							className="absolute bottom-20 left-1/2 font-serif uppercase tracking-wide -translate-x-1/2 translate-y-1/2 text-white text-3xl drop-shadow-2xl"
							style={{ opacity }}
						>
							Click to About
						</motion.div>
					</motion.div>
				</div>
				<RevealOnScrollParagraph />
				<div className="h-screen"></div>
			</motion.div>

			<div className="w-full grid place-items-center">
				<ScaleUpParagraph />
			</div>
		</>
	);
};
export default JamesBond;

const RevealOnScrollParagraph = () => {
	const paragraphContainerRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: paragraphContainerRef,
		offset: ["start end", "end start"],
	});

	const blur = useTransform(
		scrollYProgress,
		[0, 0.45, 0.52, 1],
		[10, 0, 0, 10],
		{ clamp: true }
	);
	const blurFilter = useTransform(blur, (b) => `blur(${b}px)`);
	const paragraphText = `Lorem ipsum dolor, sit 
	amet consectetur adipisicing 
	elit. Aliquid 
						veniam iure magni modi 
                        in nam corporis repudiandae
					    `;

	const lines = paragraphText
		.split("\n")
		.filter((line) => line.trim() !== "");

	return (
		<div className="h-[calc(20vh)] flex justify-center items-center mt-50">
			<div className="text-5xl w-[calc(100vw-20rem)] leading-14 tracking-wide uppercase font-serif">
				{lines.map((line, index) => (
					<ParagraphLine key={index} text={line} />
				))}
			</div>
		</div>
	);
};

const ParagraphLine = ({ text }: { text: string }) => {
	const lineRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: lineRef,
		offset: ["start end", "end start"], // Animation starts when line enters view, ends when it leaves
	});

	// Same blur logic, but now applied to each line's scroll progress
	const blur = useTransform(
		scrollYProgress,
		[0, 0.45, 0.55, 1], // Input range for each line's scroll
		[40, 0, 0, 40], // Output blur value
		{ clamp: true }
	);
	const blurFilter = useTransform(blur, (b) => `blur(${b}px)`);

	return (
		<motion.p
			ref={lineRef}
			style={{ filter: blurFilter }}
			className="mb-8" // Add some margin between lines if needed
		>
			{text}
		</motion.p>
	);
};

const ScaleUpParagraph = () => {
	const headingContainerRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: headingContainerRef,
		offset: ["start 90%", "end center"],
	});
	const blur = useTransform(scrollYProgress, [0, 1], [20, 0]);
	const blurFilter = useTransform(blur, (b) => `blur(${b}px)`);

	return (
		<>
			<motion.div
				className="text-center !text-6xl font-serif mb-20 uppercase"
				ref={headingContainerRef}
				style={{ filter: blurFilter }}
			>
				<ScaleUpParagraphAnimation>Lorem</ScaleUpParagraphAnimation>
			</motion.div>
			<div className="h-[calc(150vh)] grid grid-cols-2 text-xl w-6xl place-items-start gap-64">
				<div className="flex flex-col gap-20">
					<ScaleUpParagraphAnimation>
						Lorem ipsum dolor sit amet consectetur adipisicing elit.
						Nulla eligendi tempora laudantium impedit? Magni
						voluptatibus aliquam eum tempore quo unde alias nam,
						quasi hic omnis aspernatur, architecto beatae at
						voluptas!
					</ScaleUpParagraphAnimation>
					<ScaleUpParagraphAnimation>
						Lorem ipsum dolor sit amet consectetur adipisicing elit.
						Nulla eligendi tempora laudantium impedit? Magni
						voluptatibus aliquam eum tempore quo unde alias nam,
						quasi hic omnis aspernatur, architecto beatae at
						voluptas!
					</ScaleUpParagraphAnimation>
				</div>
				<ScaleUpParagraphAnimation>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit.
					Aperiam earum eius veritatis neque ad. Quisquam, quis.
					Dignissimos quo saepe doloribus cupiditate sequi, nulla
					minus est voluptate perspiciatis obcaecati voluptas
					quibusdam.
				</ScaleUpParagraphAnimation>
			</div>
		</>
	);
};

const ScaleUpParagraphAnimation = ({ children }: { children: string }) => {
	const containerRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start 90%", "center center"],
	});

	const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);
	useMotionValueEvent(scale, "change", (current) => {
		console.log(current);
	});

	return (
		<>
			<motion.p ref={containerRef} style={{ scale }}>
				{children}
			</motion.p>
		</>
	);
};
