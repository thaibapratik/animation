"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const menuLinks = [
	{
		path: "/gsap",
		label: "Home",
	},
	{
		path: "/gsap/about",
		label: "About",
	},
	{
		path: "/gsap/work",
		label: "Work",
	},
	{
		path: "/gsap/lab",
		label: "Contact",
	},
	{
		path: "/gsap/lab",
		label: "Lab",
	},
];

const socialLinks = ["X", "instagram", "facebook", "dribble", "linkedin"];

const Menu = () => {
	const tl = useRef<gsap.core.Timeline | null>(null);
	const containerRef = useRef(null);
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

	useGSAP(
		() => {
			gsap.set(".menu-items", { y: 75 });

			tl.current = gsap
				.timeline({ paused: true })
				.to(".menu-overlay", {
					duration: 1.25,
					clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
					ease: "power4.inOut",
				})
				.to(".menu-items", {
					duration: 1.25,
					y: 0,
					stagger: 0.1,
					ease: "power4.inOut",
					delay: -0.75,
				});
		},
		{ scope: containerRef }
	);

	useEffect(() => {
		if (isMenuOpen) {
			tl.current!.play();
		} else {
			tl.current!.reverse();
		}
	}, [isMenuOpen]);

	return (
		<div ref={containerRef} className="text-black font-inter uppercase">
			<div className="flex justify-between px-10 py-5">
				<div>
					<Link href="/">Codegrid</Link>
				</div>
				<div onClick={() => setIsMenuOpen((current) => !current)}>
					<p>{isMenuOpen ? "Close" : "Menu"}</p>
				</div>
			</div>
			<div className="menu-overlay">
				<div className="relative h-[calc(100vh-2.5rem)] z-10">
					<div className="ml-70">
						{menuLinks.map((menu) => (
							<div className="text-6xl menu-items">
								<Link href={menu.path}>{menu.label}</Link>
							</div>
						))}
					</div>
					<div className="flex gap-50 text-sm items-end absolute bottom-8 left-5">
						<div className="text-8xl">
							<p>&#x2715;</p>
						</div>
						<div>
							{socialLinks.map((link) => (
								<div>
									<Link href={link}>{link}</Link>
								</div>
							))}
						</div>
						<div>
							<p>info@example.com</p>
							<p>123456789</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
export default Menu;
