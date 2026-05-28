import { Playlist } from "../models/playlist.model.js";

export const getUserPlaylists = async (req, res, next) => {
	try {
		const userId = req.auth.userId;

		const playlists = await Playlist.find({ userId });
		res.status(200).json(playlists);
	} catch (error) {
		next(error);
	}
};

export const getPlaylistById = async (req, res, next) => {
	try {
		const { id } = req.params;

		const playlist = await Playlist.findById(id).populate("songs");

		if (!playlist) {
			return res.status(404).json({ message: "Playlist not found" });
		}

		res.status(200).json(playlist);
	} catch (error) {
		next(error);
	}
};

export const createPlaylist = async (req, res, next) => {
	try {
		const userId = req.auth.userId;
		const { title } = req.body;

		const playlist = new Playlist({
			title,
			userId,
		});

		await playlist.save();

		res.status(201).json(playlist);
	} catch (error) {
		next(error);
	}
};

export const addSongToPlaylist = async (req, res, next) => {
	try {
		const { playlistId } = req.params;
		const { songId } = req.body;

		const playlist = await Playlist.findById(playlistId);

		if (!playlist) {
			return res.status(404).json({ message: "Playlist not found" });
		}

		// prevent duplicates
		if (playlist.songs.includes(songId)) {
			return res.status(400).json({ message: "Song already in playlist" });
		}

		playlist.songs.push(songId);
		await playlist.save();

		res.status(200).json(playlist);
	} catch (error) {
		next(error);
	}
};

export const updatePlaylist = async (req, res, next) => {
	try {
		const { id } = req.params;
		const { title } = req.body;

		const playlist = await Playlist.findByIdAndUpdate(
			id,
			{ title },
			{ new: true }
		);

		if (!playlist) {
			return res.status(404).json({ message: "Playlist not found" });
		}

		res.status(200).json(playlist);
	} catch (error) {
		next(error);
	}
};		