"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Page() {
	const [centered, setCentered] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => setCentered(false), 1000); // 2 seconds centered
		return () => clearTimeout(timer);
	}, []);

	return (
		<div className="fixed inset-0 bg-neutral-900 flex items-center justify-center">
			{centered ? (
				<motion.div
					layoutId="photoId"
					className="fixed left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 w-64"
					initial={{ scale: 1.3 }}
					animate={{ scale: 1 }}
					transition={{ duration: 0.5 }}
				>
					<div className="w-64 h-80 bg-neutral-700 rounded-lg" />
				</motion.div>
			) : (
				<main className="fixed inset-0 grid grid-cols-8 grid-rows-9 h-screen w-screen gap-4 p-8 bg-neutral-900">
					{/* Top Navigation / Header area */}
					<div className="col-span-8 row-span-1 bg-neutral-800 rounded-lg" />

					{/* Left main content block */}
					<div className="bg-neutral-800 col-span-4 row-span-5 rounded-lg" />

					{/* Photo's spot in the grid */}
					<motion.div
						className="col-span-2 row-span-5 flex items-center justify-center"
						layoutId="photoId"
					>
						<div className="w-full h-full bg-neutral-700 rounded-lg" />
					</motion.div>

					{/* Right content block / Image gallery placeholder */}
					<div className="bg-neutral-800 col-span-2 row-span-8 rounded-lg" />

					{/* Bottom Left content block */}
					<div className="bg-neutral-800 col-span-3 row-span-3 rounded-lg" />

					{/* Bottom Middle content block (contact) */}
					<div className="bg-neutral-800 col-span-3 row-span-3 rounded-lg" />

					{/* Placeholder for small element at the bottom right */}
					<div className="bg-neutral-800 col-span-2 row-span-1 rounded-lg" />
				</main>
			)}
		</div>
	);
}
