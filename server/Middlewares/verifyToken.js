const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {

    // const token = req.headers['authorization'];

    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

    if (!token) return res.status(403).json({ message: 'Access denied' });


    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.clientId = decoded._id;

        next();

    } catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
};


module.exports = verifyToken;
