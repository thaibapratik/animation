"use client";

import { useState } from "react";
import HeadingStaggering from "./components/HeadingStaggering";
import IntroPage from "./components/IntroPage";
import { motion } from "framer-motion";

const Clement = () => {
	const [showHomePage, setShowHomePage] = useState<boolean>(false);
	const variants = {
		initial: { y: 0 },
		whileHover: { y: "-100%" },
	};

	return (
		<div className="bg-green-300">
			<div>
				<IntroPage setShowHomePage={setShowHomePage} />
			</div>
			<div>
				{showHomePage && <HeadingStaggering text="CLEMENT GRELLIER" />}
				<div className="grid grid-cols-2 place-items-center">
					<div className="ml-8 mt-2 w-xl">
						<img
							src="https://images.unsplash.com/photo-1630233313373-a03df7d139c9?q=80&w=1638&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
							alt="watch"
							className="aspect-video object-bottom object-cover"
							height={200}
							width={600}
						/>
						<p className="text-black text-xl font-medium mt-2 tracking-tight">
							Lorem ipsum dolor sit, amet consectetur adipisicing
							elit. amet consectetur adipisicing elit.
						</p>
					</div>
					<div className="w-lg">
						<p className="text-black/80 text-lg font-light mb-8">
							Lorem ipsum dolor sit, amet consectetur adipisicing
							elit. Aliquam, cum sequi? Quod laboriosam ex itaque
							repellendus fugiat dignissimos.
						</p>
						<motion.button className="relative text-black text-md px-6 py-3 font-medium border border-black rounded-full cursor-pointer overflow-hidden">
							<motion.p
								className="absolute inset-0 flex items-center justify-center text-black z-10"
								initial={{ y: 0 }}
								whileHover={{ y: "-100%", scale: 0.3 }}
							>
								Check me out
							</motion.p>

							<motion.div
								className="relative z-20 -top-20 inset-0 flex items-center justify-center text-white"
								initial={{ y: "-150", scale:0.3 }}
								whileHover={{y: 0, scale: 1}}
							>
								Check me out
							</motion.div>
						</motion.button>
					</div>
				</div>
			</div>
		</div>
	);
};
export default Clement;
