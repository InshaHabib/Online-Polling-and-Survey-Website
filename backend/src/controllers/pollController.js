import Poll from "../models/Poll.js";
import validatePoll from "../utils/validatePoll.js";

export const createPoll = async (req, res) => {
  const error = validatePoll(req.body);
  if (error) return res.status(400).json({ message: error });

  const poll = await Poll.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.status(201).json(poll);
};

export const updatePoll = async (req, res) => {
  const poll = await Poll.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!poll)
    return res.status(404).json({ message: "Poll not found" });

  res.json(poll);
};

export const deletePoll = async (req, res) => {
  const poll = await Poll.findByIdAndDelete(req.params.id);
  if (!poll)
    return res.status(404).json({ message: "Poll not found" });

  res.json({ message: "Poll deleted" });
};

export const getAllPolls = async (req, res) => {
  const polls = await Poll.find();
  res.json(polls);
};

export const getPollById = async (req, res) => {
  const poll = await Poll.findById(req.params.id);
  if (!poll)
    return res.status(404).json({ message: "Poll not found" });

  res.json(poll);
};
