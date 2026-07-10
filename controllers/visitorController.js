const Visitor = require("../models/Visitor");
const geoip = require("geoip-lite");
/* ===========================================================
   Track Visitor
=========================================================== */

exports.trackVisitor = async (req, res) => {
  try {
    const {
      sessionId,
      page,
      pageTitle,
      browser,
      browserVersion,
      os,
      osVersion,
      deviceType,
      screenWidth,
      screenHeight,
      language,
      referrer,
      source,
      medium,
      campaign,
      userAgent,
    } = req.body;

     const ipAddress =
  req.headers["x-forwarded-for"]?.split(",")[0] ||
  req.socket.remoteAddress ||
  req.ip;

   // Lookup location
    const geo = geoip.lookup(ipAddress);

    console.log("IP:", ipAddress);
    console.log("Geo:", geo);

    await Visitor.create({
      ipAddress,
      sessionId,
      page,
      pageTitle,

      city: geo?.city || "Unknown",
      state: geo?.region || "Unknown",
      country: geo?.country || "Unknown",
      timezone: geo?.timezone || "Unknown",

      latitude: geo?.ll?.[0] || 0,
      longitude: geo?.ll?.[1] || 0,

      browser,
      browserVersion,
      os,
      osVersion,
      deviceType,
      screenWidth,
      screenHeight,
      language,
      referrer,
      source,
      medium,
      campaign,
      userAgent,
      lastSeen: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Visitor tracked successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Dashboard Cards
=========================================================== */

exports.getDashboard = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const liveTime = new Date(Date.now() - 5 * 60 * 1000);

    const [
      totalVisitors,
      uniqueVisitors,
      todayVisitors,
      liveVisitors,
      pageViews,
      returningVisitors,
    ] = await Promise.all([
      Visitor.countDocuments(),

      Visitor.distinct("ipAddress"),

      Visitor.countDocuments({
        createdAt: { $gte: today },
      }),

      Visitor.countDocuments({
        lastSeen: { $gte: liveTime },
      }),

      Visitor.countDocuments(),

      Visitor.aggregate([
        {
          $group: {
            _id: "$ipAddress",
            count: { $sum: 1 },
          },
        },
        {
          $match: {
            count: { $gt: 1 },
          },
        },
      ]),
    ]);

    res.json({
      success: true,
      cards: {
        totalVisitors,
        uniqueVisitors: uniqueVisitors.length,
        todayVisitors,
        liveVisitors,
        pageViews,
        returningVisitors: returningVisitors.length,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Visitor Trend
=========================================================== */

exports.getVisitorTrend = async (req, res) => {
  try {
    const data = await Visitor.aggregate([
      {
        $group: {
          _id: {
            year: {
              $year: "$createdAt",
            },
            month: {
              $month: "$createdAt",
            },
            day: {
              $dayOfMonth: "$createdAt",
            },
          },
          visitors: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
          "_id.day": 1,
        },
      },
    ]);

    res.json({
      success: true,
      trend: data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Device Analytics
=========================================================== */

exports.getDeviceAnalytics = async (req, res) => {
  try {
    const devices = await Visitor.aggregate([
      {
        $group: {
          _id: "$deviceType",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);

    res.json({
      success: true,
      devices,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Browser Analytics
=========================================================== */

exports.getBrowserAnalytics = async (req, res) => {
  try {
    const browsers = await Visitor.aggregate([
      {
        $group: {
          _id: "$browser",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);

    res.json({
      success: true,
      browsers,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Top Pages
=========================================================== */

exports.getTopPages = async (req, res) => {
  try {
    const pages = await Visitor.aggregate([
      {
        $group: {
          _id: "$page",
          views: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          views: -1,
        },
      },
      {
        $limit: 10,
      },
    ]);

    res.json({
      success: true,
      pages,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Recent Visitors
=========================================================== */

exports.getRecentVisitors = async (req, res) => {
  try {
    const visitors = await Visitor.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .select(
        "page city state country browser deviceType createdAt"
      );

    res.json({
      success: true,
      visitors,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
/* ===========================================================
   Visitor List
=========================================================== */

exports.getVisitors = async (req, res) => {
  try {
    const {
      page,
      country,
      device,
      browser,
      search,
      pageNumber = 1,
      limit = 20,
    } = req.query;

    const filter = {};

    // Website page filter
    if (page) {
      filter.page = page;
    }

    // Country filter
    if (country) {
      filter.country = country;
    }

    // Device filter
    if (device) {
      filter.deviceType = device;
    }

    // Browser filter
    if (browser) {
      filter.browser = browser;
    }

    // Search
    if (search) {
      filter.$or = [
        { city: { $regex: search, $options: "i" } },
        { country: { $regex: search, $options: "i" } },
        { browser: { $regex: search, $options: "i" } },
        { deviceType: { $regex: search, $options: "i" } },
        { page: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (Number(pageNumber) - 1) * Number(limit);

    const [visitors, total] = await Promise.all([
      Visitor.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),

      Visitor.countDocuments(filter),
    ]);

    res.json({
      success: true,
      total,
      page: Number(pageNumber),
      totalPages: Math.ceil(total / Number(limit)),
      visitors,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};