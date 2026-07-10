const { admin } = require('../config/db');

/**
 * Express middleware to verify Firebase Auth ID Token.
 */
const requireAuth = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // Dev mode bypass/mock user if requested and in development
        if (process.env.NODE_ENV === 'development') {
            console.log('[Dev-Auth] Missing auth token. Applying mock user state.');
            req.user = {
                uid: 'mock-user-123',
                email: 'john@company.com',
                name: 'John Doe'
            };
            return next();
        }
        return res.status(401).json({ error: 'Unauthorized: No token provided' });
    }

    const token = authHeader.split('Bearer ')[1];

    try {
        // Verify Firebase Token
        const decodedToken = await admin.auth().verifyIdToken(token);
        req.user = decodedToken;
        next();
    } catch (error) {
        console.error('Error verifying Firebase token:', error.message);
        
        // Graceful fallback for mock tests in development
        if (process.env.NODE_ENV === 'development') {
            console.log('[Dev-Auth] Token validation failed, falling back to mock user.');
            req.user = {
                uid: 'mock-user-123',
                email: 'john@company.com',
                name: 'John Doe'
            };
            return next();
        }

        return res.status(401).json({ error: 'Unauthorized: Invalid token' });
    }
};

module.exports = requireAuth;
