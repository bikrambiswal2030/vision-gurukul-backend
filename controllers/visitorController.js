const Visitor = require("../models/Visitor");
const geoip = require("geoip-lite"); // used only as an offline fallback

/* ===========================================================
   Geolocation Helper
   Uses ip-api.com (free, no key required, ~better accuracy than
   the static GeoLite2 database bundled with geoip-lite).
   Falls back to geoip-lite if the API call fails or is unreachable.
=========================================================== */

// Simple in-memory cache so repeat visits from the same IP
// don't re-hit the external API every time.
const geoCache = new Map();
const GEO_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function isPrivateOrLocalIp(ip) {
  if (!ip) return true;
  const cleaned = ip.replace("::ffff:", "");
  return (
    cleaned === "127.0.0.1" ||
    cleaned === "::1" ||
    cleaned.startsWith("10.") ||
    cleaned.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(cleaned)
  );
}

async function getGeoData(ipAddress) {
  // Local/private/dev IPs can't be geolocated by any external service
  if (isPrivateOrLocalIp(ipAddress)) {
    return null;
  }

  const cached = geoCache.get(ipAddress);
  if (cached && Date.now() - cached.timestamp < GEO_CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000); // 3s timeout

    const response = await fetch(
      `http://ip-api.com/json/${ipAddress}?fields=status,city,regionName,country,timezone,lat,lon`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);

    const data = await response.json();

    if (data.status === "success") {
      const result = {
        city: data.city,
        region: data.regionName,
        country: data.country,
        timezone: data.timezone,
        ll: [data.lat, data.lon],
      };
      geoCache.set(ipAddress, { data: result, timestamp: Date.now() });
      return result;
    }
  } catch (err) {
    console.log("ip-api lookup failed, falling back to geoip-lite:", err.message);
  }

  // Fallback: offline database lookup
  const fallback = geoip.lookup(ipAddress);
  return fallback || null;
}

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
    const geo = await getGeoData(ipAddress);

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