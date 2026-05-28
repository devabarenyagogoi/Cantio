import { create } from "zustand";

type VisualizerType = "bars" | "wave" | "circle" | "particles" | "none";

interface VisualizerSettings {
    type: VisualizerType;
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
}

interface VisualizerStore extends VisualizerSettings {
    setSettings: (settings: Partial<VisualizerSettings>) => void;
}

export const useVisualizerStore = create<VisualizerStore>((set) => ({
    type: "bars",
    primaryColor: "#ffffff",
    secondaryColor: "#d4d4d8", // zinc-300
    backgroundColor: "transparent",
    setSettings: (settings) => 
		set((state) => {
			const updated = { ...state, ...settings };

			localStorage.setItem("visualizer-settings", JSON.stringify(updated));

			return updated;
		}),
}));