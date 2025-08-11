"use client";

import PageAnimationTransition from "@/components/PageAnimationTransition";
import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const PageAnimationLayout = ({ children }: { children: React.ReactNode }) => {
	const pathname = usePathname();

	return (
		<div className="bg-green-300 text-black uppercase h-screen">
			<nav className="flex justify-between px-20 h-16 items-center text-xl">
				<LinkWithTransition href="/page-transition/">
					Home
				</LinkWithTransition>
				<div className="flex gap-10">
					<LinkWithTransition href="/page-transition/about">
						About
					</LinkWithTransition>
					<LinkWithTransition href="/page-transition/contact">
						Contact
					</LinkWithTransition>
				</div>
			</nav>

			<AnimatePresence mode="wait">
				<PageAnimationTransition key={pathname}>
					<div className="flex justify-center items-center text-9xl h-[calc(100vh-4rem)]">
						{children}
					</div>
				</PageAnimationTransition>
			</AnimatePresence>
		</div>
	);
};

export default PageAnimationLayout;

type Props = {
	href: string;
	children: React.ReactNode;
	className?: string;
};

const LinkWithTransition = ({ href, children, className }: Props) => {
	const router = useRouter();
	const [isTransitioning, setIsTransitioning] = useState(false);

	const handleClick = (e: React.MouseEvent) => {
		e.preventDefault();
		setIsTransitioning(true);

		// Delay for animation
		setTimeout(() => {
			router.push(href);
		}, 1000); // match your animation duration
	};

	return (
		<a href={href} onClick={handleClick} className={className}>
			{children}
		</a>
	);
};
