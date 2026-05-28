import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
	getUserPlaylists,
	getPlaylistById,
	createPlaylist,
    addSongToPlaylist,
	updatePlaylist,
} from "../controller/playlist.controller.js";

const router = Router();

router.use(protectRoute);

router.get("/", getUserPlaylists);
router.get("/:id", getPlaylistById);
router.post("/", createPlaylist);
router.post("/:playlistId/songs", addSongToPlaylist);
router.put("/:id", updatePlaylist);

export default router;