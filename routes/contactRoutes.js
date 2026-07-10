const express = require("express");

const {
  createContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
} = require("../controllers/contactController");

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Contacts
 *   description: Contact Management APIs
 */

/**
 * @swagger
 * /api/contacts:
 *   post:
 *     summary: Create a new contact
 *     tags: [Contacts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               message:
 *                 type: string
 *                 example: I want to know more about your courses.
 *     responses:
 *       201:
 *         description: Contact Created Successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */

router.post("/", createContact);
/**
 * @swagger
 * /api/contacts:
 *   get:
 *     summary: Get all contacts
 *     tags: [Contacts]
 *     responses:
 *       200:
 *         description: List of all contacts
 *       500:
 *         description: Internal Server Error
 */

router.get("/", getContacts);

/**
 * @swagger
 * /api/contacts/{id}:
 *   get:
 *     summary: Get contact by ID
 *     tags: [Contacts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Contact ID
 *     responses:
 *       200:
 *         description: Contact Details
 *       404:
 *         description: Contact Not Found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", getContactById);
/**
 * @swagger
 * /api/contacts/{id}:
 *   put:
 *     summary: Update contact status
 *     tags: [Contacts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Contact ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: Resolved
 *     responses:
 *       200:
 *         description: Contact Updated Successfully
 *       404:
 *         description: Contact Not Found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", updateContactStatus);
/**
 * @swagger
 * /api/contacts/{id}:
 *   delete:
 *     summary: Delete contact
 *     tags: [Contacts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Contact ID
 *     responses:
 *       200:
 *         description: Contact Deleted Successfully
 *       404:
 *         description: Contact Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteContact);

module.exports = router;