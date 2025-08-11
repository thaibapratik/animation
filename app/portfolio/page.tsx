import React from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
	return (
		<div className="min-h-screen bg-gray-900 p-6 font-sans">
			{/* Header */}
			<header className="w-full mb-6 bg-gray-800 rounded-xl px-6 py-4 flex items-center justify-between text-pink-200">
				<h1 className="font-semibold text-lg">JULIA HUANG</h1>
				<nav className="space-x-6 text-xs uppercase">
					<a href="#projects" className="hover:text-pink-300">
						Projects
					</a>
					<a href="#about" className="hover:text-pink-300">
						About
					</a>
					<a href="#contact" className="hover:text-pink-300">
						Contact
					</a>
				</nav>
			</header>

			{/* Main Grid Layout */}
			<div className="grid grid-cols-9 grid-rows-9 gap-4">
				{/* Hero Section - spans 5 columns */}
				<div className="md:col-span-4 row-span-5 bg-gray-800 rounded-xl p-8 flex flex-col justify-center relative">
					{/* Decorative circle */}
					<div className="absolute top-8 left-8 w-24 h-24 opacity-10">
						<svg viewBox="0 0 100 100" className="text-pink-300">
							<circle
								cx="50"
								cy="50"
								r="40"
								fill="currentColor"
							/>
						</svg>
					</div>
					<h2 className="text-4xl font-bold text-white mb-2">
						Artist Redefining
					</h2>
					<h3 className="text-3xl font-light italic text-gray-300 mb-2">
						Architecture{" "}
						<span className="font-bold text-white">with</span>
					</h3>
					<h2 className="text-4xl font-bold text-white">
						AI-Driven Design
					</h2>
				</div>

				{/* Portrait Section - spans 3 columns */}
				<motion.div
					className="md:col-span-2 row-span-5 bg-gray-700 rounded-xl overflow-hidden"
					initial={{ y: 20 }}
					animate={{ y: 0 }}
				>
					<div className="w-full h-full flex items-center justify-center text-gray-500">
						Profile Image
					</div>
				</motion.div>

				{/* Projects Section - spans 4 columns */}
				<div className="md:col-span-3 row-span-8 bg-gray-800 rounded-xl p-6 flex flex-col">
					{/* Project Card with title and arrow */}
					<div className="flex justify-between items-center mb-3">
						<h3 className="text-lg font-medium text-white">
							Musea
						</h3>
						<div className="p-1 text-pink-300">
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M7 17L17 7M17 7H7M17 7V17"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</div>
					</div>

					{/* Project Image */}
					<div className="bg-gray-700 rounded-lg mb-6 aspect-[4/3] flex items-center justify-center text-gray-500">
						Project Image
					</div>

					{/* Project Links */}
					<div className="space-y-4 text-white">
						<div className="py-2 border-b border-gray-700">
							Elara
						</div>
						<div className="py-2 border-b border-gray-700">
							Verve
						</div>
						<div className="py-2">Zephyr</div>
					</div>

					{/* Social Links */}
				</div>

				{/* Bio Section - spans 3 columns */}
				<div className="md:col-span-3 row-span-4 bg-gray-800 rounded-xl p-6 flex flex-col justify-center relative">
					{/* Decorative circle */}
					<div className="absolute top-4 left-4 text-pink-300 opacity-20">
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<circle
								cx="12"
								cy="12"
								r="8"
								stroke="currentColor"
								strokeWidth="2"
							/>
						</svg>
					</div>
					<p className="text-sm text-gray-300 mt-6">
						Julia Huang is an innovative AI artist, renowned for
						blending cutting-edge technology with creative
						expression. Based in LA, she crafts unique digital art
						experiences accessible globally.
					</p>
				</div>

				{/* Contact Section - spans 5 columns */}
				<div className="md:col-span-3 row-span-4 bg-gray-700 rounded-xl p-6 flex flex-col justify-between">
					<div className="mb-4">
						<p className="text-sm text-gray-400">
							Have some questions?
						</p>
					</div>
					<div className="flex justify-between items-center">
						<h3 className="text-3xl font-medium text-white">
							Contact me
						</h3>
						<div className="p-2 text-pink-300">
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M7 17L17 7M17 7H7M17 7V17"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</div>
					</div>
				</div>

				{/* Empty space to maintain grid alignment - spans 4 columns */}
				<div className="md:col-span-3 row-span-1 bg-gray-500 rounded-xl flex justify-around items-center">
					<a href="#" className="hover:text-pink-300">
						INSTAGRAM
					</a>
					<a href="#" className="hover:text-pink-300">
						TWITTER
					</a>
					<a href="#" className="hover:text-pink-300">
						LINKEDIN
					</a>
				</div>
			</div>
		</div>
	);
}
