const SEO = require("../models/Seo");

// GET SEO
const getSEO = async (req, res) => {
  try {
    let seo = await SEO.findOne();

    if (!seo) {
      seo = await SEO.create({});
    }

    res.status(200).json({
      success: true,
      seo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE SEO
const updateSEO = async (req, res) => {
  try {
    let seo = await SEO.findOne();

    if (!seo) {
      seo = await SEO.create(req.body);
    } else {
      seo = await SEO.findByIdAndUpdate(
        seo._id,
        req.body,
        {
          new: true,
        }
      );
    }

    res.status(200).json({
      success: true,
      message: "SEO updated successfully",
      seo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getSEO,
  updateSEO,
};