// Validate profile data
const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof professionalTitle !== 'string' || !professionalTitle.trim() ||
        typeof biography !== 'string' || !biography.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    next();
};

// Handle unknown routes
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
};

// Centralized error handler
const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = {
    validateProfile,
    notFound,
    errorHandler
};