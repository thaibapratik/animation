"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const ScrollAnimation = () => {
	useEffect(() => {
		gsap.to(".feature", {
			scrollTrigger: {
				trigger: ".feature",
				start: "top 80%",
				end: "bottom 20%",
				scrub: true, // smooth animation sync with scroll
				// markers: true, // uncomment for debugging
			},
			y: 100,
			opacity: 1,
		});
	}, []);

	return (
		<div className="min-h-[200vh] bg-green-300 text-black p-10">
			<div className="h-screen flex items-center justify-center">
				<h1 className="text-3xl font-bold">Scroll down</h1>
			</div>

			<div className="feature opacity-0 translate-y-[-100px] bg-black p-10 rounded-lg transition-all duration-300">
				<h2 className="text-white text-2xl font-bold">I'm a feature</h2>
				<p className="text-white mt-2">
					I will fade and slide in when scrolled into view.
				</p>
			</div>
		</div>
	);
};

export default ScrollAnimation;
