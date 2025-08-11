"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const AnimationIndex = () => {
	const [click, setClick] = useState(false);
	const tl = useRef<gsap.core.Timeline | null>(null);

	useEffect(() => {
		tl.current = gsap.timeline({
			defaults: { duration: 0.5, ease: "power2.out" },
			paused: true, // initially paused
		});

		tl.current
			.from(".header", { y: -50, opacity: 0 })
			.addLabel("startSubtext")
			.fromTo(
				".subtext",
				{ y: -20, opacity: 0 },
				{ y: 0, opacity: 1 },
				"startSubtext"
			)
			.from(".cta-btn", { y: -20, opacity: 0 }, "startSubtext+=0.07");
	}, []);

	useEffect(() => {
		if (!tl.current) return;

		if (click) {
			tl.current.play();
		} else {
			tl.current.reverse();
		}
	}, [click]);

	return (
		<div className="text-black">
			<div className="header flex justify-between w-full border p-5">
				<h1 className="font-bold font-serif">Logo</h1>
				<ul className="flex gap-10">
					<li>Home</li>
					<li>About</li>
					<li>Contact</li>
				</ul>
			</div>

			<div className="subtext w-1/3 mt-20 ml-5">
				<p>
					Lorem ipsum dolor sit amet, consectetur adipisicing elit.
					Rerum quidem corrupti adipisci modi, ipsum aperiam!
				</p>
			</div>

			<div>
				<button className="cta-btn px-5 py-2 border rounded-full mt-10 ml-20">
					Check this out
				</button>
			</div>

			<div className="w-full flex justify-center mt-10">
				<button
					className="animation-btn px-5 py-3 border cursor-pointer rounded-full"
					onClick={() => setClick((current) => !current)}
				>
					Click for animation
				</button>
			</div>
		</div>
	);
};

export default AnimationIndex;
