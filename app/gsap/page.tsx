"use client";

import gsap from "gsap";

const GsapIndexPage = () => {
	gsap.to(".box", { x: 200 });
	return (
		<div>
			Index<sup>{"(01)"}</sup>
			<div className="h-20 w-20 bg-blue-300 box" />
		</div>
	);
};
export default GsapIndexPage;
