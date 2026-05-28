import { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
	const [query, setQuery] = useState("");
	const [isFocused, setIsFocused] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const { songs, albums } = useMusicStore();
	const { setCurrentSong, initializeQueue } = usePlayerStore();
	const navigate = useNavigate();

	const uniqueSongs = songs;

	const filteredSongs = query
		? uniqueSongs.filter((song) =>
				song.title.toLowerCase().includes(query.toLowerCase()) ||
				song.artist.toLowerCase().includes(query.toLowerCase())
		  )
		: [];

	const filteredAlbums = query && albums
		? albums.filter((album) =>
				album.title.toLowerCase().includes(query.toLowerCase()) ||
				album.artist.toLowerCase().includes(query.toLowerCase())
		  )
		: [];

	const hasResults = filteredSongs.length > 0 || filteredAlbums.length > 0;

	const handleSelectSong = (songId: string) => {
		const song = uniqueSongs.find((s) => s._id === songId);
		if (!song) return;
		initializeQueue(uniqueSongs);
		setCurrentSong(song);
		setQuery("");
	};

	const handleSelectAlbum = (albumId: string) => {
		navigate(`/albums/${albumId}`);
		setQuery("");
	};

	// close dropdown on outside click
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setQuery("");
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<div
			ref={containerRef}
			className={`relative transition-all duration-300 ${
				isFocused ? "w-[min(400px,50vw)]" : "w-[min(280px,30vw)]"
			} min-w-0`}
		>
			{/* Input */}
			<div className="flex items-center bg-zinc-800 rounded-md px-3 py-2">
				<Search className="w-4 h-4 text-zinc-400 mr-2 flex-shrink-0" />
				<input
					type="text"
					placeholder="Search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					onFocus={() => setIsFocused(true)}
					onBlur={() => setIsFocused(false)}
					className="bg-transparent outline-none text-sm w-full text-white placeholder:text-zinc-400 min-w-0"
				/>
				{query && (
					<button
						onClick={() => setQuery("")}
						className="text-zinc-400 hover:text-white text-xs ml-2 flex-shrink-0"
					>
						✕
					</button>
				)}
			</div>

			{/* Dropdown */}
			{query && (
				<div className="absolute top-full mt-2 w-full bg-zinc-900 rounded-md shadow-lg border border-zinc-800 max-h-80 overflow-y-auto z-50">
					{hasResults ? (
						<>
							{/* Songs section */}
							{filteredSongs.length > 0 && (
								<>
									<div className="px-3 pt-2 pb-1 text-xs text-zinc-500 uppercase tracking-wider">
										Songs
									</div>
									{filteredSongs.slice(0, 5).map((song) => (
										<div
											key={song._id}
											onClick={() => handleSelectSong(song._id)}
											className="flex items-center gap-3 px-3 py-2 hover:bg-zinc-800 cursor-pointer"
										>
											<img
												src={song.imageUrl}
												alt={song.title}
												className="w-8 h-8 rounded object-cover flex-shrink-0"
											/>
											<div className="min-w-0">
												<div className="font-medium text-sm truncate">{song.title}</div>
												<div className="text-xs text-zinc-400 truncate">{song.artist}</div>
											</div>
										</div>
									))}
								</>
							)}

							{/* Albums section */}
							{filteredAlbums.length > 0 && (
								<>
									<div className="px-3 pt-2 pb-1 text-xs text-zinc-500 uppercase tracking-wider border-t border-zinc-800">
										Albums
									</div>
									{filteredAlbums.slice(0, 3).map((album) => (
										<div
											key={album._id}
											onClick={() => handleSelectAlbum(album._id)}
											className="flex items-center gap-3 px-3 py-2 hover:bg-zinc-800 cursor-pointer"
										>
											<img
												src={album.imageUrl}
												alt={album.title}
												className="w-8 h-8 rounded object-cover flex-shrink-0"
											/>
											<div className="min-w-0">
												<div className="font-medium text-sm truncate">{album.title}</div>
												<div className="text-xs text-zinc-400 truncate">
													Album • {album.artist}
												</div>
											</div>
										</div>
									))}
								</>
							)}
						</>
					) : (
						<div className="px-3 py-2 text-sm text-zinc-400">No results</div>
					)}
				</div>
			)}
		</div>
	);
};

export default SearchBar;