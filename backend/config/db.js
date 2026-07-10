const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

const serviceAccountPath = path.join(__dirname, 'firebase-service-account.json');
let firestoreDb;

try {
    if (fs.existsSync(serviceAccountPath)) {
        const serviceAccount = require(serviceAccountPath);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        console.log('Firebase Admin SDK initialized successfully via service account JSON.');
    } else {
        // Fallback for development/testing if file doesn't exist yet
        const projectId = process.env.FIREBASE_PROJECT_ID || 'novaresearch-ai-placeholder';
        admin.initializeApp({
            projectId: projectId
        });
        console.log(`Firebase Admin SDK initialized using project ID fallback: "${projectId}".`);
        console.log(`[Warning]: Place your Firebase service account credentials file at backend/config/firebase-service-account.json for production.`);
    }
    firestoreDb = admin.firestore();
} catch (error) {
    console.error('Failed to initialize Firebase Admin SDK:', error.message);
    if (process.env.NODE_ENV === 'development') {
        console.log('Running in Development mode: Mocking database layer to avoid crashes.');
        firestoreDb = {
            collection: () => ({
                doc: () => ({
                    set: async () => true,
                    get: async () => ({ exists: false }),
                    update: async () => true
                })
            })
        };
    } else {
        process.exit(1);
    }
}

module.exports = {
    admin,
    db: firestoreDb
};
