"use client";

import Nav from "@/components/Nav";
import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const PersonLayout = ({ children }: { children: any }) => {
	const pathname = usePathname();
	return (
		<header className="bg-green-200 text-black">
			<Nav />
			<AnimatePresence mode="wait">
				<motion.div key={pathname}>{children}</motion.div>
			</AnimatePresence>
		</header>
	);
};

export default PersonLayout;
