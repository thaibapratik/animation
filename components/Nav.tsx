"use client";

import { useRouter } from "next/navigation";

const Nav = () => {
	const router = useRouter();
	return (
		<div className="flex justify-around h-20 items-center">
			<h3
				className="uppercase cursor-pointer"
				onClick={() => router.push("/person")}
			>
				James Bond
			</h3>
			<div className="h-14 w-14 flex items-center justify-center rounded-full uppercase border border-black text-sm">
				<p>Menu</p>
			</div>
		</div>
	);
};
export default Nav;
