const Blog = require("../models/Blog");

// Build a clean public URL from the uploaded file, independent of whatever
// absolute/relative path Multer used internally on disk. This always matches
// how server.js serves the folder: app.use("/uploads", express.static(...)).
//
// NOTE: mirrors courseController's buildImageUrl convention. If your
// utils/upload.js routes by fieldname into per-model subfolders (the way it
// does for courses -> uploads/courses/), add a "coverImage" -> uploads/blogs/
// mapping there too so this path actually matches where the file lands.
const buildImageUrl = (req) => {
  if (!req.file) return undefined;
  return `/uploads/blogs/${req.file.filename}`;
};

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Ensures the slug is unique by appending -2, -3, etc. if needed.
// excludeId lets updates keep their own slug without colliding with themselves.
async function generateUniqueSlug(title, excludeId) {
  const base = slugify(title);
  let slug = base;
  let counter = 2;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const query = { slug };
    if (excludeId) query._id = { $ne: excludeId };
    const existing = await Blog.findOne(query);
    if (!existing) return slug;
    slug = `${base}-${counter}`;
    counter += 1;
  }
}

const parseTags = (tags) => {
  if (Array.isArray(tags)) return tags.map((t) => String(t).trim()).filter(Boolean);
  if (typeof tags === "string") {
    try {
      const parsed = JSON.parse(tags);
      if (Array.isArray(parsed)) return parsed.map((t) => String(t).trim()).filter(Boolean);
    } catch {
      // fall through to comma-split
    }
    return tags.split(",").map((t) => t.trim()).filter(Boolean);
  }
  return [];
};

// CREATE BLOG
const createBlog = async (req, res) => {
  try {
    const imageUrl = buildImageUrl(req);
    if (imageUrl) req.body.coverImage = imageUrl;

    if (req.body.tags !== undefined) req.body.tags = parseTags(req.body.tags);

    req.body.slug = await generateUniqueSlug(req.body.slug || req.body.title);

    if (req.body.status === "Published") {
      req.body.publishedAt = new Date();
    }

    const blog = await Blog.create(req.body);

    res.status(201).json({
      success: true,
      message: "Blog post created successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL BLOGS
// Admin calls this with no query to get everything (Draft + Published).
// The public blog page calls it with ?status=Published.
const getBlogs = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;

    const blogs = await Blog.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE BLOG BY ID (admin — editing)
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE BLOG BY SLUG (public — reading), increments view count
const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE BLOG
const updateBlog = async (req, res) => {
  try {
    const imageUrl = buildImageUrl(req);
    if (imageUrl) req.body.coverImage = imageUrl;

    if (req.body.tags !== undefined) req.body.tags = parseTags(req.body.tags);

    if (req.body.title) {
      req.body.slug = await generateUniqueSlug(
        req.body.slug || req.body.title,
        req.params.id
      );
    }

    // Stamp publishedAt the first time a post transitions into Published.
    if (req.body.status === "Published") {
      const existing = await Blog.findById(req.params.id);
      if (existing && existing.status !== "Published") {
        req.body.publishedAt = new Date();
      }
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post updated successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE BLOG
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
};
