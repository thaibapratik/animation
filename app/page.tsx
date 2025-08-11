import React from "react";

export default function Portfolio() {
	return (
		<div className="min-h-screen bg-pink-200 p-6 font-sans">
			{/* ─── HEADER ───────────────────────────────────────────── */}
			<header className="w-full mb-6 bg-pink-100 rounded-xl px-6 py-4 flex items-center justify-between">
				<h1 className="font-semibold text-lg">JULIA HUANG</h1>
				<nav className="space-x-6 text-sm uppercase">
					<a href="#projects">Projects</a>
					<a href="#about">About</a>
					<a href="#contact">Contact</a>
				</nav>
			</header>

			{/* ─── CONTENT GRID ───────────────────────────────────── */}
			<div className="grid grid-cols-4 grid-rows-4 gap-4">
				{/* Hero (spans cols 1–2, rows 2–3) */}
				<div className="col-span-2 row-span-2 bg-pink-100 p-6 rounded-xl">
					<h2 className="text-2xl font-bold">
						Artist Redefining
						<br />
						<span className="italic font-light">
							Architecture
						</span>{" "}
						with
						<br />
						<span className="font-extrabold">AI‑Driven Design</span>
					</h2>
				</div>

				{/* Portrait (col 3, rows 2–3) */}
				<div className="col-span-1 row-span-2 bg-pink-50 rounded-xl overflow-hidden">
					<img
						src="https://via.placeholder.com/300x400"
						alt="Portrait"
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Projects (col 4, rows 2–3) */}
				<div
					id="projects"
					className="col-span-1 row-span-2 bg-pink-100 p-4 rounded-xl flex flex-col justify-between"
				>
					<div>
						<img
							src="https://via.placeholder.com/150x100"
							alt="Musea"
							className="rounded-lg mb-2"
						/>
						<p className="font-semibold text-sm">Musea</p>
					</div>
					<ul className="text-sm text-gray-700 space-y-1">
						<li>Elara</li>
						<li>Verve</li>
						<li>Zephyr</li>
					</ul>
				</div>

				{/* Bio (col 1, row 4) */}
				<div
					id="about"
					className="col-span-1 bg-pink-300 p-4 rounded-xl text-sm leading-relaxed"
				>
					Julia Huang is an innovative AI artist, renowned for
					blending cutting‑edge technology with creative expression.
				</div>

				{/* Contact Card (cols 2–3, row 4) */}
				<div
					id="contact"
					className="col-span-2 bg-pink-400 p-6 rounded-xl flex flex-col justify-between"
				>
					<p className="text-sm">Have some questions?</p>
					<h3 className="text-2xl font-bold">Contact me</h3>
				</div>

				{/* Socials (col 4, row 4) */}
				<div className="col-span-1 bg-pink-100 p-4 rounded-xl h-full flex flex-col justify-center space-y-2 text-xs uppercase">
					<a
						href="https://instagram.com"
						target="_blank"
						rel="noopener"
					>
						Instagram
					</a>
					<a
						href="https://twitter.com"
						target="_blank"
						rel="noopener"
					>
						Twitter
					</a>
					<a
						href="https://linkedin.com"
						target="_blank"
						rel="noopener"
					>
						LinkedIn
					</a>
				</div>
			</div>
		</div>
	);
}
