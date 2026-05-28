import { usePlaylistStore } from "@/stores/usePlaylistStore";

const AddToPlaylistModal = ({ songId, onClose }: any) => {
	const { playlists, addSongToPlaylist } = usePlaylistStore();

	const handleAdd = async (playlistId: string) => {
		await addSongToPlaylist(playlistId, songId);
		onClose();
	};

	return (
		<div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
			<div className="bg-zinc-900 p-4 rounded-md w-80">
				<h2 className="text-white text-lg mb-4">Add to Playlist</h2>

				<div className="space-y-2 max-h-60 overflow-y-auto">
					{playlists.map((playlist) => (
						<div
							key={playlist._id}
							onClick={() => handleAdd(playlist._id)}
							className="p-2 hover:bg-zinc-800 rounded cursor-pointer text-white"
						>
							{playlist.title}
						</div>
					))}
				</div>

				<button
					onClick={onClose}
					className="mt-4 text-sm text-zinc-400 hover:text-white"
				>
					Cancel
				</button>
			</div>
		</div>
	);
};

export default AddToPlaylistModal;