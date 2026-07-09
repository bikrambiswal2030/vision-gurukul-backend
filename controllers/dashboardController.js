const Course = require("../models/Course");
const Admission = require("../models/Admission");
const Contact = require("../models/Contact");

const getDashboardStats = async (req, res) => {
  try {
    const totalCourses = await Course.countDocuments();

    const totalAdmissions =
      await Admission.countDocuments();

    const pendingAdmissions =
      await Admission.countDocuments({
        status: "Pending",
      });

    const approvedAdmissions =
      await Admission.countDocuments({
        status: "Approved",
      });

    const totalContacts =
      await Contact.countDocuments();

    const newContacts =
      await Contact.countDocuments({
        status: "New",
      });

    res.status(200).json({
      success: true,

      stats: {
        totalCourses,
        totalAdmissions,
        pendingAdmissions,
        approvedAdmissions,
        totalContacts,
        newContacts,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};