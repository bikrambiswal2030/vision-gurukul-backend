const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  changePassword,
} = require("../controllers/userController");

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: User Management APIs
 */

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: Admin@123
 *               role:
 *                 type: string
 *                 example: admin
 *     responses:
 *       201:
 *         description: User Created Successfully
 *       400:
 *         description: Invalid Request
 *       500:
 *         description: Internal Server Error
 */
router.post("/", createUser);
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of Users
 *       500:
 *         description: Internal Server Error
 */

router.get("/", getUsers);
/**
 * @swagger
 * /api/users/change-password:
 *   put:
 *     summary: Change user password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *                 example: Admin@123
 *               newPassword:
 *                 type: string
 *                 example: Admin@456
 *     responses:
 *       200:
 *         description: Password Changed Successfully
 *       400:
 *         description: Invalid Password
 *       500:
 *         description: Internal Server Error
 */

router.put(
  "/change-password",
  changePassword
);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User Details
 *       404:
 *         description: User Not Found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", getUserById);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               role:
 *                 type: string
 *     responses:
 *       200:
 *         description: User Updated Successfully
 *       404:
 *         description: User Not Found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", updateUser);
/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User Deleted Successfully
 *       404:
 *         description: User Not Found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteUser);

module.exports = router;