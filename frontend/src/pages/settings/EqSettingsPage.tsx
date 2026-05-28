import { useEqStore } from "@/stores/useEQStore";

const EqSettingsPage = () => {
  const { bands, setGain, reset } = useEqStore();

  return (
    <div className="p-6 flex flex-col gap-4">
      {bands.map((band, i) => (
        <div key={band.freq} className="flex flex-col gap-1">
          <div className="flex justify-between text-sm">
            <label className="text-zinc-400">
              {band.label}{" "}
              <span className="text-zinc-600 text-xs">
                ({band.freq >= 1000 ? `${band.freq / 1000}kHz` : `${band.freq}Hz`})
              </span>
            </label>
            <span className="text-zinc-400 font-mono text-xs">
              {band.gain > 0 ? "+" : ""}{band.gain.toFixed(1)} dB
            </span>
          </div>

          <input
            type="range"
            min={-12}
            max={12}
            step={0.1}
            value={band.gain}
            onChange={(e) => setGain(i, parseFloat(e.target.value))}
            className="w-full accent-white"
          />
        </div>
      ))}

      <button
        onClick={reset}
        className="mt-2 px-4 py-2 rounded bg-zinc-700 hover:bg-zinc-600 text-white text-sm w-fit"
      >
        Reset EQ
      </button>
    </div>
  );
};

export default EqSettingsPage;