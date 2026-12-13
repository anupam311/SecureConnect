import Note from "../models/Note.js";
import appEvents from "../events/eventEmitter.js";

export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const note = await Note.create({
            title,
            content,
            owner: req.user._id
        });

        appEvents.emit("noteCreated", note.title, req.user.username);

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: "Could not create note", error: error.message });
    }
};

export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ owner: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Could not get notes", error: error.message });
    }
};

export const getNote = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(note);
    } catch (error) {
        res.status(400).json({ message: "Invalid note ID" });
    }
};

export const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { title, content },
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note
        });
    } catch (error) {
        res.status(400).json({ message: "Could not update note", error: error.message });
    }
};

export const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: "Invalid note ID" });
    }
};