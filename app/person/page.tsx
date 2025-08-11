"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";

const transition = { duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] };
const Person = () => {
	const router = useRouter();
	return (
		<div className="bg-green-200 h-[calc(100vh-5rem)] w-full flex justify-center items-center pb-30">
			<motion.div
				className="h-70 w-60"
				initial={{ height: 280, width: "100%", y: "83%" }}
				animate={{ height: 280, width: 240, y: 0 }}
				transition={transition}
			>
				<div
					className="h-full w-full overflow-hidden cursor-pointer"
					onClick={() => router.push("/person/james-bond")}
				>
					<motion.img
						whileHover={{ scale: 1.1 }}
						transition={transition}
						src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
						alt="girl"
						className="object-cover object-center h-full w-full"
					/>
				</div>
				<motion.div
					initial={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={transition}
					className="uppercase text-[10px] flex justify-between"
				>
					<p>James Bond</p>
					<p>Nepal</p>
				</motion.div>
			</motion.div>
		</div>
	);
};

export default Person;
