import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { Clock, Pause, Play, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { axiosInstance } from "@/lib/axios";
import { usePlaylistStore } from "@/stores/usePlaylistStore";

const formatDuration = (seconds: number) => {
	const minutes = Math.floor(seconds / 60);
	const remainingSeconds = seconds % 60;
	return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

const PlaylistPage = () => {
	const { id } = useParams();
	const [playlist, setPlaylist] = useState<any>(null);
	const { updatePlaylist } = usePlaylistStore();

	const { currentSong, isPlaying, playAlbum, togglePlay } = usePlayerStore();

	const [isEditing, setIsEditing] = useState(false);
	const [newTitle, setNewTitle] = useState("");

	useEffect(() => {
		const fetchPlaylist = async () => {
			try {
				const res = await axiosInstance.get(`/playlists/${id}`);
				setPlaylist(res.data);
			} catch (err) {
				console.error("Error fetching playlist", err);
			}
		};

		if (id) fetchPlaylist();
	}, [id]);

	if (!playlist) return null;

	const handlePlayPlaylist = () => {
		const isCurrentPlaying = playlist.songs.some(
			(song: any) => song._id === currentSong?._id
		);

		if (isCurrentPlaying) togglePlay();
		else playAlbum(playlist.songs, 0);
	};

	const handlePlaySong = (index: number) => {
		playAlbum(playlist.songs, index);
	};

	return (
		<div className='h-full'>
			<ScrollArea className='h-full rounded-md'>
				<div className='relative min-h-full'>
					{/* background */}
					<div
						className='absolute inset-0 bg-gradient-to-b from-[#ffffff]/40 via-zinc-900/80 to-zinc-900'
						aria-hidden='true'
					/>

					<div className='relative z-10'>
						{/* header */}
						<div className='flex p-6 gap-6 pb-8'>
							<img
								src="/cantio.png"
								alt={playlist.title}
								className='w-[240px] h-[240px] shadow-xl rounded'
							/>

							<div className='flex flex-col justify-end flex-1'>
								<p className='text-sm font-medium'>Playlist</p>

								{/* Title */}
								<div className="flex items-end justify-between w-full">
									{isEditing ? (
										<input
											value={newTitle}
											autoFocus
											onChange={(e) => setNewTitle(e.target.value)}
											onKeyDown={async (e) => {
												if (e.key === "Enter") {
													await updatePlaylist(playlist._id, newTitle);
													const res = await axiosInstance.get(`/playlists/${playlist._id}`);
													setPlaylist(res.data);
													setIsEditing(false);
												}
												if (e.key === "Escape") {
													setIsEditing(false);
												}
											}}
											className="text-7xl font-bold bg-transparent border-b border-zinc-600 focus:border-white outline-none w-full"
										/>
									) : (
										<h1
											className='text-7xl font-bold my-4 cursor-pointer'
											onClick={() => {
												setIsEditing(true);
												setNewTitle(playlist.title);
											}}
										>
											{playlist.title}
										</h1>
									)}

									{isEditing && (
										<button
											onClick={async () => {
												await updatePlaylist(playlist._id, newTitle);
												const res = await axiosInstance.get(`/playlists/${playlist._id}`);
												setPlaylist(res.data);
												setIsEditing(false);
											}}
											className="ml-4 p-2 rounded-full transition shrink-0"
										>
											<Check className="h-5 w-5 text-white" />
										</button>
									)}
								</div>

								<div className='text-sm text-zinc-100 mt-2'>
									{playlist.songs.length} songs
								</div>
							</div>
						</div>

						{/* play button */}
						<div className='px-6 pb-4 flex items-center gap-6'>
							<Button
								onClick={handlePlayPlaylist}
								size='icon'
								className='w-14 h-14 rounded-full bg-zinc-100 hover:bg-zinc-400 hover:scale-105 transition-all'
							>
								{isPlaying &&
								playlist.songs.some((s: any) => s._id === currentSong?._id) ? (
									<Pause className='h-7 w-7 text-black' />
								) : (
									<Play className='h-7 w-7 text-black' />
								)}
							</Button>
						</div>

						{/* table */}
						<div className='bg-black/20 backdrop-blur-sm'>
							<div className='grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-10 py-2 text-sm text-zinc-400 border-b border-white/5'>
								<div>#</div>
								<div>Title</div>
								<div>Added</div>
								<div>
									<Clock className='h-4 w-4' />
								</div>
							</div>

							<div className='px-6'>
								<div className='space-y-2 py-4'>
									{playlist.songs.map((song: any, index: number) => {
										const isCurrentSong = currentSong?._id === song._id;

										return (
											<div
												key={song._id}
												onClick={() => handlePlaySong(index)}
												className='grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-4 py-2 text-sm text-zinc-400 hover:bg-white/5 rounded-md group cursor-pointer'
											>
												<div className='flex items-center justify-center'>
													{isCurrentSong && isPlaying ? (
														<div className='size-4 text-white'>♫</div>
													) : (
														<span className='group-hover:hidden'>{index + 1}</span>
													)}
													{!isCurrentSong && (
														<Play className='h-4 w-4 hidden group-hover:block' />
													)}
												</div>

												<div className='flex items-center gap-3'>
													<img src={song.imageUrl} className='size-10' />

													<div>
														<div className='font-medium text-white'>{song.title}</div>
														<div>{song.artist}</div>
													</div>
												</div>

												<div>{song.createdAt.split("T")[0]}</div>
												<div>{formatDuration(song.duration)}</div>
											</div>
										);
									})}
								</div>
							</div>
						</div>

					</div>
				</div>
			</ScrollArea>
		</div>
	);
};

export default PlaylistPage;