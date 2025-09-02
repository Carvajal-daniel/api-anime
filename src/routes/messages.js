const express = require("express");
const router = express.Router();
const controllerMessages = require("../controllers/messages");
const middlewareMessages = require("../middlewares/messages");
const middlewareToken = require("../middlewares/authToken");

router.post(
    "/messages",
    middlewareToken.authToken,
    middlewareMessages.validateMessage,
    controllerMessages.createMessage
)

router.get(
    "/messages/:groupId",
    middlewareToken.authToken,
    controllerMessages.getMessages
)

module.exports = router;