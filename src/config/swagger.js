import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Address Microservice API",
            version: "1.0.0",
            description: "Swagger documentation for the User Address Management APIs",
        },

        servers: [
            {
                url: "http://localhost:2003",
                description: "Local Development Server",
            },
            // Add your deployed (Render) URL here when you want to test live:
            // { url: "https://your-address-service.onrender.com", description: "Production Server" },
        ],

        // JWT Authentication
        components: {
            securitySchemes: {
                BearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Enter the JWT token you got from the Auth service login API",
                },
            },

            schemas: {
                ApiResponse: {
                    type: "object",
                    properties: {
                        success: { type: "boolean", example: true },
                        message: { type: "string", example: "Operation successful" },
                    },
                },

                Address: {
                    type: "object",
                    properties: {
                        _id: { type: "string", example: "665f1c2e8a1b2c3d4e5f6a7b" },
                        userId: { type: "string", example: "665f1c2e8a1b2c3d4e5f0001" },
                        full_name: { type: "string", example: "Prashanth" },
                        phone: { type: "string", example: "9876543210" },
                        building_number: { type: "string", example: "12-4/B" },
                        street: { type: "string", example: "MG Road" },
                        landmark: { type: "string", example: "Near City Mall" },
                        city: { type: "string", example: "Hyderabad" },
                        state: { type: "string", example: "Telangana" },
                        pincode: { type: "string", example: "500001" },
                        country: { type: "string", example: "India" },
                        address_type: { type: "string", enum: ["home", "work", "other"], example: "home" },
                        is_default: { type: "boolean", example: true },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
            },
        },

        tags: [
            {
                name: "Address",
                description: "Add, view, update, delete and set default delivery addresses (max 3 per user)",
            },
        ],
    },

    // Read Swagger comments from route files
    apis: [
        path.join(__dirname, "../routes/*.js").replace(/\\/g, "/"),
    ],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;