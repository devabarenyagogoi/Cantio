import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEffect, useRef } from "react";
import { useEqStore } from "@/stores/useEQStore";

const AudioPlayer = () => {
	const audioRef = useRef<HTMLAudioElement>(null);
	const prevSongRef = useRef<string | null>(null);

	const { currentSong, isPlaying, playNext } = usePlayerStore();

	// handle play/pause logic
	useEffect(() => {
		const ac = (window as any).audioContext as AudioContext;
		if (ac?.state === "suspended") ac.resume(); // ← add this

		if (isPlaying) {
			audioRef.current?.play().catch(() => {});
		} else {
			audioRef.current?.pause();
		}
	}, [isPlaying]);

	// handle song ends
	useEffect(() => {
		const audio = audioRef.current;

		const handleEnded = () => {
			playNext();
		};

		audio?.addEventListener("ended", handleEnded);

		return () => audio?.removeEventListener("ended", handleEnded);
	}, [playNext]);

	// handle song changes
	useEffect(() => {
		if (!audioRef.current || !currentSong) return;

		const audio = audioRef.current;

		// check if this is actually a new song
		const isSongChange = prevSongRef.current !== currentSong?.audioUrl;
		if (isSongChange) {
			audio.src = currentSong?.audioUrl;
			// reset the playback position
			audio.currentTime = 0;

			prevSongRef.current = currentSong?.audioUrl;

			if (isPlaying) audio.play();
		}
	}, [currentSong, isPlaying]);

	// for visualizer & EQ
	useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;

		// ← Only run if not already set up
		if ((window as any).audioContext) return;

		const audioContext = new AudioContext();
		const analyzer = audioContext.createAnalyser();
		analyzer.fftSize = 256;

		const bands = [
			{ freq: 60,    type: "lowshelf"  as BiquadFilterType },
			{ freq: 170,   type: "peaking"   as BiquadFilterType },
			{ freq: 310,   type: "peaking"   as BiquadFilterType },
			{ freq: 600,   type: "peaking"   as BiquadFilterType },
			{ freq: 1000,  type: "peaking"   as BiquadFilterType },
			{ freq: 3000,  type: "peaking"   as BiquadFilterType },
			{ freq: 6000,  type: "peaking"   as BiquadFilterType },
			{ freq: 12000, type: "highshelf" as BiquadFilterType },
		];

		const eqFilters = bands.map((band) => {
			const filter = audioContext.createBiquadFilter();
			filter.type = band.type;
			filter.frequency.value = band.freq;
			filter.gain.value = 0;
			filter.Q.value = 1;
			return filter;
		});

		const source = audioContext.createMediaElementSource(audio);
		source.connect(eqFilters[0]);
		for (let i = 0; i < eqFilters.length - 1; i++) {
			eqFilters[i].connect(eqFilters[i + 1]);
		}
		eqFilters[eqFilters.length - 1].connect(analyzer);
		analyzer.connect(audioContext.destination);

		(window as any).audioContext = audioContext;
		(window as any).analyzer = analyzer;
		(window as any).eqFilters = eqFilters;

		const { bands: storedBands } = useEqStore.getState();
		storedBands.forEach((band, i) => {
			if (eqFilters[i]) eqFilters[i].gain.value = band.gain;
		});

		const handlePlay = () => {
			if (audioContext.state === "suspended") audioContext.resume();
		};

		audio.addEventListener("play", handlePlay);
		return () => audio.removeEventListener("play", handlePlay);
	}, []);

	return <audio ref={audioRef} crossOrigin="anonymous" />;
};
export default AudioPlayer;

