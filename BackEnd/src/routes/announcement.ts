import { Router } from "express";
import Announcement from "../models/Announcements";
import { Types } from "mongoose";
const router = Router();

/**
 * @desc Create a new announcement
 */

router.post("/", async (req, res) => {
  try {
    const { content, creator, course } = req.body;
    if (!content || !creator || !course)
      return res.status(400).json({ message: "Missing Required fileds" });
    const newAnnouncement = await Announcement.create({
      content,
      creator: {
        name: creator.name,
        imageURL: creator.imageURL,
        id: new Types.ObjectId(creator.id),
      },
      course: {
        name: course.name,
        code: course.code,
        id: new Types.ObjectId(course.id),
      },
    });
    res.status(201).json(newAnnouncement);
  } catch (err) {
    res.status(500).json({ message: "Error creating announcement", err });
  }
});

/**
 * @desc Get All announcement
 */

router.get("/", async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    res.status(200).json(announcements);
  } catch (err) {
    res.status(500).json({ message: "Error Fetching All Announcements", err });
  }
});

/**
 * @desc Get announcement by id
 */

router.get("/:id", async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement)
      return res.status(404).json({ message: "Announcement not Found" });
    res.status(200).json(announcement);
  } catch (err) {
    res.status(500).json({ message: "Error Fetching Announcement", err });
  }
});

/**
 * @desc Update an announcement by ID
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedAnnouncement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAnnouncement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.json(updatedAnnouncement);
  } catch (error) {
    res.status(500).json({ message: "Error updating announcement", error });
  }
});
/**
 * @desc Delete an announcement by ID
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedAnnouncement = await Announcement.findByIdAndDelete(
      req.params.id
    );

    if (!deletedAnnouncement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.json({ message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting announcement", error });
  }
});

export default router;
