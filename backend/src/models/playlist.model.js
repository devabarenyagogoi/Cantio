import mongoose from "mongoose";

const playlistSchema = new mongoose.Schema(
	{
		title: { type: String, required: true },
		userId: { type: String, required: true },
		imageUrl: { type: String, default: "cantio.png" },
		songs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
	},
	{ timestamps: true }
);

export const Playlist = mongoose.model("Playlist", playlistSchema);