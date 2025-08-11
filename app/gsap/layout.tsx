import Menu from "./components/Menu";
// import "../global.css";

const GsapLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="h-screen overflow-hidden">
			{/* <Menu /> */}
			<div className="font-inter text-black text-8xl flex justify-center items-center h-full">
				{children}
			</div>
		</div>
	);
};
export default GsapLayout;
