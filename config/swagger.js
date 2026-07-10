const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Vision Gurukul API",
      version: "1.0.0",
      description: "Official API Documentation for Vision Gurukul",
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === "production"
            ? "https://vision-gurukul.suraviantisuiciderod.com"
            : "http://localhost:5000",
      },
    ],
  },

  apis: [
    "./routes/*.js",
    "./controllers/*.js",
  ],
};

module.exports = swaggerJsdoc(options);