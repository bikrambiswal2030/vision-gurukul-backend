const Admission = require("../models/Admission");
const Contact = require("../models/Contact");
const Course = require("../models/Course");
const Gallery = require("../models/Gallery");
const Testimonial = require("../models/Testimonial");
const SuccessStory = require("../models/SuccessStory");
const Notice = require("../models/Notice");
const Visitor = require("../models/Visitor");

exports.getDashboardSummary = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalVisitors,
      todayVisitors,
      liveVisitors,
      admissions,
      pendingAdmissions,
      contacts,
      unreadContacts,
      courses,
      gallery,
      testimonials,
      successStories,
      notices,
    ] = await Promise.all([
      Visitor.countDocuments(),

      Visitor.countDocuments({
        createdAt: { $gte: today },
      }),

      Visitor.countDocuments({
        isOnline: true,
      }),

      Admission.countDocuments(),

      Admission.countDocuments({
        status: "Pending",
      }),

      Contact.countDocuments(),

      Contact.countDocuments({
        status: "Unread",
      }),

      Course.countDocuments(),

      Gallery.countDocuments(),

      Testimonial.countDocuments(),

      SuccessStory.countDocuments(),

      Notice.countDocuments(),
    ]);

    res.json({
      success: true,
      data: {
        totalVisitors,
        todayVisitors,
        liveVisitors,
        admissions,
        pendingAdmissions,
        contacts,
        unreadContacts,
        courses,
        gallery,
        testimonials,
        successStories,
        notices,
      },
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};