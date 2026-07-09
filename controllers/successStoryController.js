const SuccessStory = require("../models/SuccessStory");

// CREATE
const createSuccessStory = async (req, res) => {
  try {
    const story = await SuccessStory.create({
      studentName: req.body.studentName,
      course: req.body.course,
      title: req.body.title,
      description: req.body.description,
      videoType: req.body.videoType,
      rating: req.body.rating,
      status: req.body.status,
      videoUrl: req.file ? req.file.path : req.body.videoUrl,
    });

    res.status(201).json({
      success: true,
      message: "Success Story Created",
      story,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL
const getSuccessStories = async (req, res) => {
  try {
    const stories = await SuccessStory.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: stories.length,
      stories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE
const getSuccessStoryById = async (
  req,
  res
) => {
  try {
    const story =
      await SuccessStory.findById(
        req.params.id
      );

    if (!story) {
      return res.status(404).json({
        success: false,
        message: "Success Story Not Found",
      });
    }

    res.status(200).json({
      success: true,
      story,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE
const updateSuccessStory = async (
  req,
  res
) => {
  try {
    const story =
      await SuccessStory.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      message:
        "Success Story Updated Successfully",
      story,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE
const deleteSuccessStory = async (
  req,
  res
) => {
  try {
    await SuccessStory.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "Success Story Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSuccessStory,
  getSuccessStories,
  getSuccessStoryById,
  updateSuccessStory,
  deleteSuccessStory,
};