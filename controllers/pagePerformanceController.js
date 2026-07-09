const PagePerformance = require("../models/PagePerformance");

/* ===========================================================
   Track Page Performance
=========================================================== */

exports.trackPerformance = async (req, res) => {
  try {
    const {
      sessionId,
      page,
      pageTitle,

      loadTime,
      domLoad,
      firstPaint,
      firstContentfulPaint,
      largestContentfulPaint,

      // Frontend fields
      cls,
      fid,
      ttfb,

      scrollDepth,
      engagementTime,
      clicks,
      pagesVisited,

      bounced,
      exitPage,

      deviceType,
      browser,
      os,
      screenWidth,
      screenHeight,

      connectionType,
      effectiveType,
      downlink,
      rtt,

      visitorId,
    } = req.body;

    const performance = await PagePerformance.create({
      sessionId,
      page,
      pageTitle,

      loadTime,
      domLoad,
      firstPaint,
      firstContentfulPaint,
      largestContentfulPaint,

      // Map frontend values to database fields
      cumulativeLayoutShift: cls,
      firstInputDelay: fid,
      timeToFirstByte: ttfb,

      scrollDepth,
      engagementTime,
      clicks,
      pagesVisited,

      bounced,
      exitPage,

      deviceType,
      browser,
      os,
      screenWidth,
      screenHeight,

      connectionType,
      effectiveType,
      downlink,
      rtt,

      visitorId,
    });

    res.status(201).json({
      success: true,
      message: "Performance tracked successfully",
      performance,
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
    const totalPages = await PagePerformance.distinct("page");

    const [
      avgLoad,
      avgSession,
      avgScroll,
      avgCLS,
      bounceCount,
      exitCount,
      totalRecords,
    ] = await Promise.all([
      PagePerformance.aggregate([
        {
          $group: {
            _id: null,
            avg: { $avg: "$loadTime" },
          },
        },
      ]),

      PagePerformance.aggregate([
        {
          $group: {
            _id: null,
            avg: { $avg: "$engagementTime" },
          },
        },
      ]),

      PagePerformance.aggregate([
        {
          $group: {
            _id: null,
            avg: { $avg: "$scrollDepth" },
          },
        },
      ]),

      PagePerformance.aggregate([
        {
          $group: {
            _id: null,
            avg: { $avg: "$cumulativeLayoutShift" },
          },
        },
      ]),

      PagePerformance.countDocuments({
        bounced: true,
      }),

      PagePerformance.countDocuments({
        exitPage: true,
      }),

      PagePerformance.countDocuments(),
    ]);

    res.json({
      success: true,
      cards: {
        totalPages: totalPages.length,
        averageLoadTime: Number((avgLoad[0]?.avg || 0).toFixed(2)),
        averageSessionTime: Number((avgSession[0]?.avg || 0).toFixed(2)),
        averageScrollDepth: Number((avgScroll[0]?.avg || 0).toFixed(2)),
        averageCLS: Number((avgCLS[0]?.avg || 0).toFixed(3)),
        bounceRate:
          totalRecords === 0
            ? 0
            : Number(((bounceCount / totalRecords) * 100).toFixed(2)),
        exitRate:
          totalRecords === 0
            ? 0
            : Number(((exitCount / totalRecords) * 100).toFixed(2)),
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
   Performance Trend
=========================================================== */

exports.getPerformanceTrend = async (req, res) => {
  try {
    const trend = await PagePerformance.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
            day: { $dayOfMonth: "$createdAt" },
          },
          avgLoadTime: {
            $avg: "$loadTime",
          },
          avgCLS: {
            $avg: "$cumulativeLayoutShift",
          },
          avgScroll: {
            $avg: "$scrollDepth",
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
      trend,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ===========================================================
   Top Performing Pages
=========================================================== */

exports.getTopPages = async (req, res) => {
  try {
    const pages = await PagePerformance.aggregate([
      {
        $group: {
          _id: "$page",
          views: {
            $sum: 1,
          },
          avgLoadTime: {
            $avg: "$loadTime",
          },
          avgScroll: {
            $avg: "$scrollDepth",
          },
          avgSession: {
            $avg: "$engagementTime",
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
   Slow Pages
=========================================================== */

exports.getSlowPages = async (req, res) => {
  try {
    const pages = await PagePerformance.aggregate([
      {
        $group: {
          _id: "$page",
          averageLoadTime: {
            $avg: "$loadTime",
          },
          visitors: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          averageLoadTime: -1,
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
   Performance List
=========================================================== */

exports.getPerformanceList = async (req, res) => {
  try {
    const {
      page,
      search,
      pageNumber = 1,
      limit = 20,
    } = req.query;

    const filter = {};

    if (page) {
      filter.page = page;
    }

    if (search) {
      filter.$or = [
        {
          page: {
            $regex: search,
            $options: "i",
          },
        },
        {
          pageTitle: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const skip = (Number(pageNumber) - 1) * Number(limit);

    const [records, total] = await Promise.all([
      PagePerformance.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),

      PagePerformance.countDocuments(filter),
    ]);

    res.json({
      success: true,
      total,
      page: Number(pageNumber),
      totalPages: Math.ceil(total / Number(limit)),
      records,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};