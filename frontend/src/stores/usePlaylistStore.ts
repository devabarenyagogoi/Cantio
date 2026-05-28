import { create } from "zustand";
import { axiosInstance } from "@/lib/axios";

interface Playlist {
	_id: string;
	title: string;
	imageUrl?: string;
	songs: string[];
}

interface PlaylistStore {
	playlists: Playlist[];
	isLoading: boolean;

	fetchPlaylists: () => Promise<void>;
	createPlaylist: (title: string) => Promise<void>;
    addSongToPlaylist: (playlistId: string, songId: string) => Promise<void>;
	updatePlaylist: (id: string, title: string) => Promise<any>;
}

export const usePlaylistStore = create<PlaylistStore>((set) => ({
	playlists: [],
	isLoading: false,

	fetchPlaylists: async () => {
		set({ isLoading: true });
		try {
			const res = await axiosInstance.get("/playlists");
			set({ playlists: res.data });
		} catch (err) {
			console.error("Error fetching playlists", err);
		} finally {
			set({ isLoading: false });
		}
	},

	createPlaylist: async (title: string) => {
		try {
			const res = await axiosInstance.post("/playlists", { title });

			set((state) => ({
				playlists: [...state.playlists, res.data],
			}));
		} catch (err) {
			console.error("Error creating playlist", err);
		}
	},

    addSongToPlaylist: async (playlistId: string, songId: string) => {
        try {
            await axiosInstance.post(`/playlists/${playlistId}/songs`, { songId });
        } catch (err) {
            console.error("Error adding song to playlist", err);
        }
    },

	updatePlaylist: async (id: string, title: string) => {
		try {
			const res = await axiosInstance.put(`/playlists/${id}`, { title });

			set((state) => ({
				playlists: state.playlists.map((p) =>
					p._id === id ? res.data : p
				),
			}));

			return res.data;
		} catch (err) {
			console.error("Error updating playlist", err);
		}
	},

}));