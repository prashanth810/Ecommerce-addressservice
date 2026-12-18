import express from "express";
import Authmiddleware from "../middleware/Authmiddleware.js";
import { AddAddress, Deleteaddress, GetAllAddress, Updateaddress, Getsingleaddress, makeitdefault } from "../controllers/Addresscontrollers.js";
import Ratelimit from "../models/Ratelimit.js";

const Addressroute = express.Router();

/**
 * @swagger
 * /api/auth/v4/address/add:
 *   post:
 *     summary: Add New Address
 *     description: Add a new address for the logged-in user. Maximum 3 addresses per user. The first address is automatically set as default.
 *     tags:
 *       - Address
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - full_name
 *               - phone
 *               - building_number
 *               - street
 *               - landmark
 *               - city
 *               - state
 *               - pincode
 *               - address_type
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: Prashanth
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               building_number:
 *                 type: string
 *                 example: 12-4/B
 *               street:
 *                 type: string
 *                 example: MG Road
 *               landmark:
 *                 type: string
 *                 example: Near City Mall
 *               city:
 *                 type: string
 *                 example: Hyderabad
 *               state:
 *                 type: string
 *                 example: Telangana
 *               pincode:
 *                 type: string
 *                 example: "500001"
 *               country:
 *                 type: string
 *                 example: India
 *               address_type:
 *                 type: string
 *                 enum: [home, work, other]
 *                 example: home
 *               is_default:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Address created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Address created successfully !!!
 *                 data:
 *                   $ref: '#/components/schemas/Address'
 *       400:
 *         description: Missing/invalid field or maximum 3 addresses reached
 *       401:
 *         description: Unauthorized - token missing or invalid
 *       409:
 *         description: Address with this building number already exists
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
Addressroute.post("/address/add", Ratelimit(
    60 * 1000,      // 1 minute window
    5,              // 5 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, AddAddress);

/**
 * @swagger
 * /api/auth/v4/address/update/{id}:
 *   put:
 *     summary: Update Address
 *     description: Update one of the logged-in user's addresses. Send only the fields you want to change.
 *     tags:
 *       - Address
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Address ID
 *         example: 665f1c2e8a1b2c3d4e5f6a7b
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: Prashanth Kumar
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               building_number:
 *                 type: string
 *                 example: 12-4/B
 *               street:
 *                 type: string
 *                 example: MG Road
 *               landmark:
 *                 type: string
 *                 example: Near City Mall
 *               city:
 *                 type: string
 *                 example: Hyderabad
 *               state:
 *                 type: string
 *                 example: Telangana
 *               pincode:
 *                 type: string
 *                 example: "500001"
 *               country:
 *                 type: string
 *                 example: India
 *               address_type:
 *                 type: string
 *                 enum: [home, work, other]
 *                 example: work
 *               is_default:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Address updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Address updated successfully
 *                 data:
 *                   $ref: '#/components/schemas/Address'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       409:
 *         description: Another address already uses this building number
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
Addressroute.put("/address/update/:id", Ratelimit(
    60 * 1000,      // 1 minute window
    5,              // 5 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, Updateaddress);

/**
 * @swagger
 * /api/auth/v4/address/delete/{id}:
 *   delete:
 *     summary: Delete Address
 *     description: Delete one of the logged-in user's addresses.
 *     tags:
 *       - Address
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Address ID
 *         example: 665f1c2e8a1b2c3d4e5f6a7b
 *     responses:
 *       200:
 *         description: Address deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
Addressroute.delete("/address/delete/:id", Ratelimit(
    60 * 1000,      // 1 minute window
    5,              // 5 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, Deleteaddress);

/**
 * @swagger
 * /api/auth/v4/address/all:
 *   get:
 *     summary: Get All Addresses
 *     description: Get the list of all addresses of the logged-in user.
 *     tags:
 *       - Address
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Addresses fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: address fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Address'
 *                 total:
 *                   type: integer
 *                   example: 2
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
Addressroute.get("/address/all", Ratelimit(
    60 * 1000,      // 1 minute window
    10,             // 10 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, GetAllAddress);

/**
 * @swagger
 * /api/auth/v4/address/make-default:
 *   put:
 *     summary: Set Default Address
 *     description: Mark an address as default (or not). Only one address per user can be default.
 *     tags:
 *       - Address
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - addressId
 *               - is_default
 *             properties:
 *               addressId:
 *                 type: string
 *                 example: 665f1c2e8a1b2c3d4e5f6a7b
 *               is_default:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Default updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Default updated successfully
 *                 data:
 *                   $ref: '#/components/schemas/Address'
 *       400:
 *         description: addressId missing, is_default not boolean, or invalid address id
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       429:
 *         description: Too many requests (rate limit)
 *       500:
 *         description: Internal server error
 */
Addressroute.put("/address/make-default", Ratelimit(
    60 * 1000,      // 1 minute window
    20,             // 20 attempts
    5 * 60 * 1000   // 5 minute cooldown
), Authmiddleware, makeitdefault);

/**
 * @swagger
 * /api/auth/v4/address/{id}:
 *   get:
 *     summary: Get Single Address
 *     description: Get one address of the logged-in user by its ID.
 *     tags:
 *       - Address
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Address ID
 *         example: 665f1c2e8a1b2c3d4e5f6a7b
 *     responses:
 *       200:
 *         description: Address fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   description: Array containing the matching address (empty if none)
 *                   items:
 *                     $ref: '#/components/schemas/Address'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
// get single address
Addressroute.get("/address/:id", Authmiddleware, Getsingleaddress);

export default Addressroute;