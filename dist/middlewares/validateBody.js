"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePasswordResetBody = exports.validateCheckEmailBody = exports.validateRegisterBody = exports.validateLoginBody = void 0;
const validateRequest = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
        const errorMessage = error.details
            .map((detail) => detail.message.replace(/"/g, ''))
            .join(', ');
        return res.status(400).json({
            message: `Validation error: ${errorMessage}`,
            status: 400
        });
    }
    next();
};
const validationSchema_1 = require("../validations/validationSchema");
exports.validateLoginBody = validateRequest(validationSchema_1.loginSchema);
exports.validateRegisterBody = validateRequest(validationSchema_1.registerSchema);
exports.validateCheckEmailBody = validateRequest(validationSchema_1.checkEmailSchema);
exports.validatePasswordResetBody = validateRequest(validationSchema_1.passwordResetSchema);
