import { usePlayerStore } from "@/stores/usePlayerStore";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Visualizer from "@/components/Visualizer";

const SongPage = () => {
	const { currentSong } = usePlayerStore();

	if (!currentSong) {
		return (
			<div className="h-full flex items-center justify-center text-zinc-400">
				No song selected
			</div>
		);
	}

	return (
		<div className="h-full w-full overflow-hidden">
			<div
				id="slider"
				className="flex h-full w-[200%] transition-transform duration-500"
			>
				{/* SECTION 1 */}
				<div className="w-full h-full flex items-center justify-center bg-black relative">
					<img
						src={currentSong.imageUrl}
						alt={currentSong.title}
						className="h-full w-full object-contain"
					/>

					{/* > Arrow */}
					<button
						onClick={() => {
							const slider = document.getElementById("slider");
							if (slider) slider.style.transform = "translateX(-50%)";
						}}
						className="absolute right-6 z-20 w-10 h-10 flex items-center justify-center 
						bg-black/30 backdrop-blur-sm rounded-md
						opacity-0 hover:opacity-100 transition"
					>
						<ChevronRight className="w-6 h-6 text-white" />
					</button>
				</div>

				{/* SECTION 2 */}
				<div className="w-full h-full flex items-center justify-center bg-black relative overflow-hidden">
					
					<img
						src={currentSong.imageUrl}
						alt={currentSong.title}
						className="absolute inset-0 h-full w-full object-contain blur z-0"
					/>
					
					<div className="absolute inset-0 bg-black/50 z-5"></div>

					<div className="relative z-10 w-full h-full">
						<Visualizer />
					</div>

					{/* < Arrow */}
					<button
						onClick={() => {
							const slider = document.getElementById("slider");
							if (slider) slider.style.transform = "translateX(0%)";
						}}
						className="absolute left-6 z-20 w-10 h-10 flex items-center justify-center 
						bg-black/30 backdrop-blur-sm rounded-md
						opacity-0 hover:opacity-100 transition"
					>
						<ChevronLeft className="w-6 h-6 text-white" />
					</button>
				</div>
			</div>
		</div>
	);
};

export default SongPage;