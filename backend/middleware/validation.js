const validateUser = (req, res, next) => {
    const { name, email } = req.body;

    // if name and email exists
    if (!name || !email) {
        res.status(400).json({
            success: false,
            message: "name and email is required"
        });
    };

    // validate email format
    const emailRegrex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegrex.test(email)) {
        res.status(400).json({
            success: false,
            message: 'Please provide a valid email address'
        });
    };

    // validate name length
    if (name.trim().lenght < 2) {
        res.status(400).json({
            success: false,
            message: "Name must be at least 2 character long"
        })
    }

    next();
};

module.exports = validateUser;