const express = require("express");

const {
  createAdmission,
  getAdmissions,
  getAdmissionById,
  updateAdmissionStatus,
  deleteAdmission,
} = require("../controllers/admissionController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Admissions
 *     description: Admission Management APIs
 */

/**
 * @swagger
 * /api/admissions:
 *   post:
 *     summary: Create a new admission
 *     tags: [Admissions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentName:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               course:
 *                 type: string
 *                 example: Full Stack Development
 *     responses:
 *       201:
 *         description: Admission Created Successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */

router.post("/", createAdmission);
/**
 * @swagger
 * /api/admissions:
 *   get:
 *     summary: Get all admissions
 *     tags: [Admissions]
 *     responses:
 *       200:
 *         description: List of all admissions
 *       500:
 *         description: Internal Server Error
 */

router.get("/", getAdmissions);

/**
 * @swagger
 * /api/admissions/{id}:
 *   get:
 *     summary: Get admission by ID
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Admission ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission details
 *       404:
 *         description: Admission Not Found
 *       500:
 *         description: Internal Server Error
 */

router.get("/:id", getAdmissionById);

/**
 * @swagger
 * /api/admissions/{id}:
 *   put:
 *     summary: Update admission status
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Admission ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: Approved
 *     responses:
 *       200:
 *         description: Admission Updated Successfully
 *       404:
 *         description: Admission Not Found
 *       500:
 *         description: Internal Server Error
 */

router.put("/:id", updateAdmissionStatus);

/**
 * @swagger
 * /api/admissions/{id}:
 *   delete:
 *     summary: Delete admission
 *     tags: [Admissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Admission ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission Deleted Successfully
 *       404:
 *         description: Admission Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteAdmission);

module.exports = router;