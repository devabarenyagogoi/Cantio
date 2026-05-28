import { useState } from "react";
import { ChevronDown } from "lucide-react";
import VisualizerSettingsPage from "./VisualizerSettingsPage";
import EqSettingsPage from "./EqSettingsPage";

const SettingsPage = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [isEqOpen, setIsEqOpen] = useState(false);

	return (
		<div className="h-full w-full overflow-y-auto text-white">
			<div className="p-8 max-w-md">

				<h1 className="text-2xl font-bold mb-6">Settings</h1>

				{/* visualizer header */}
				<div
					onClick={() => setIsOpen(!isOpen)}
					className="flex items-center justify-between p-2 bg-black rounded-md cursor-pointer transition"
				>
					<span className="font-medium">Visualizer Settings</span>

					<ChevronDown
						className={`w-5 h-5 transition-transform duration-300 ${
							isOpen ? "rotate-180" : ""
						}`}
					/>
				</div>

				{/* visualizer content */}
				<div
					className={`transition-all duration-300 overflow-hidden ${
						isOpen ? "max-h-[1000px] mt-4" : "max-h-0"
					}`}
				>
					<div className="bg-black rounded-md">
						<VisualizerSettingsPage />
					</div>
				</div>

				{/* EQ header*/}
				<div
					onClick={() => setIsEqOpen(!isEqOpen)}
					className="flex items-center justify-between p-2 bg-black rounded-md cursor-pointer transition mt-4"
				>
					<span className="font-medium">Equalizer</span>

					<ChevronDown
						className={`w-5 h-5 transition-transform duration-300 ${
							isEqOpen ? "rotate-180" : ""
						}`}
					/>
				</div>

				{/* EQ content */}
				<div
					className={`transition-all duration-300 overflow-hidden ${
						isEqOpen ? "max-h-[2000px] mt-2" : "max-h-0"
					}`}
				>
					<div className="bg-black rounded-md">
						<EqSettingsPage />
					</div>
				</div>

			</div>
		</div>
	);
};

export default SettingsPage;