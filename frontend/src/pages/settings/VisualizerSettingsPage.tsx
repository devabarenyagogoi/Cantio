import { useState } from "react";
import { useVisualizerStore } from "@/stores/useVisualizerStore";

type VisualizerType = "bars" | "wave" | "circle" | "particles" | "none";

const VisualizerSettingsPage = () => {
	const {
		type: storeType,
		primaryColor: storePrimary,
		secondaryColor: storeSecondary,
		backgroundColor: storeBackground,
		setSettings,
	} = useVisualizerStore();

	const [type, setType] = useState<VisualizerType>(storeType);
	const [primaryColor, setPrimaryColor] = useState(storePrimary);
	const [secondaryColor, setSecondaryColor] = useState(storeSecondary);
	const [backgroundColor, setBackgroundColor] = useState(storeBackground);

	const handleApply = () => {
		setSettings({
			type,
			primaryColor,
			secondaryColor,
			backgroundColor,
		});
	};

	return (
		<div className="h-full w-full overflow-y-auto text-white">
			<div className="p-8 max-w-md flex flex-col gap-6">

				{/* Type */}
				<div className="flex flex-col gap-2">
					<label className="text-sm text-zinc-400">Visualizer Type</label>
					<select
						value={type}
						onChange={(e) =>
							setType(e.target.value as VisualizerType)
						}
						className="p-2 rounded bg-zinc-800 text-white"
					>
						<option value="bars">Bars</option>
						<option value="wave">Wave</option>
						<option value="circle">Circle</option>
						<option value="particles">Particles</option>
						<option value="none">None</option>
					</select>
				</div>

				{/* Primary */}
				<div className="flex flex-col gap-2">
					<label className="text-sm text-zinc-400">Primary Color</label>
					<input
						type="color"
						value={primaryColor}
						onChange={(e) => setPrimaryColor(e.target.value)}
						className="w-16 h-10"
					/>
				</div>

				{/* Secondary */}
				<div className="flex flex-col gap-2">
					<label className="text-sm text-zinc-400">Secondary Color</label>
					<input
						type="color"
						value={secondaryColor}
						onChange={(e) => setSecondaryColor(e.target.value)}
						className="w-16 h-10"
					/>
				</div>

				{/* Background */}
				<div className="flex flex-col gap-2">
					<label className="text-sm text-zinc-400">Background Color</label>
					<input
						type="color"
						value={backgroundColor}
						onChange={(e) => setBackgroundColor(e.target.value)}
						className="w-16 h-10"
					/>
				</div>

				{/* Buttons */}
				<div className="flex gap-4 mt-4">
					<button
						onClick={() => {
							localStorage.removeItem("visualizer-settings");
							window.location.reload();
						}}
						className="px-4 py-2 rounded bg-zinc-700 hover:bg-zinc-600"
					>
						Reset
					</button>

					<button
						onClick={handleApply}
						className="px-4 py-2 rounded bg-white text-black hover:bg-gray-200"
					>
						Apply
					</button>
				</div>
			</div>
		</div>
	);
};

export default VisualizerSettingsPage;