import { create } from "zustand";

interface EqBand {
  freq: number;
  label: string;
  gain: number;
  type: BiquadFilterType;
}

interface EqStore {
  bands: EqBand[];
  setGain: (index: number, gain: number) => void;
  reset: () => void;
}

const defaultBands: EqBand[] = [
  { freq: 60,    label: "Sub Bass",  gain: 0, type: "lowshelf"  },
  { freq: 170,   label: "Bass",      gain: 0, type: "peaking"   },
  { freq: 310,   label: "Low Mid",   gain: 0, type: "peaking"   },
  { freq: 600,   label: "Mid",       gain: 0, type: "peaking"   },
  { freq: 1000,  label: "Upper Mid", gain: 0, type: "peaking"   },
  { freq: 3000,  label: "Presence",  gain: 0, type: "peaking"   },
  { freq: 6000,  label: "Brilliance",gain: 0, type: "peaking"   },
  { freq: 12000, label: "Treble",    gain: 0, type: "highshelf" },
];

export const useEqStore = create<EqStore>((set) => ({
  bands: defaultBands,
  setGain: (index, gain) =>
    set((state) => {
      const bands = [...state.bands];
      bands[index] = { ...bands[index], gain };

      // Apply to live audio filters if they exist
      const filters: BiquadFilterNode[] = (window as any).eqFilters ?? [];
      if (filters[index]) filters[index].gain.value = gain;

      return { bands };
    }),
  reset: () =>
    set((state) => {
      const filters: BiquadFilterNode[] = (window as any).eqFilters ?? [];
      filters.forEach((f) => (f.gain.value = 0));
      return { bands: state.bands.map((b) => ({ ...b, gain: 0 })) };
    }),
}));