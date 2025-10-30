const express = require('express')
const dotenv = require('dotenv')
const { MongoClient, ServerApiVersion } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors')

dotenv.config()

// Connection URL from MongoDB Atlas
const url = process.env.MONGO_URI;
const client = new MongoClient(url, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

// Database Name
const dbName = 'passwallet';
const app = express()
const port = process.env.PORT || 3000
app.use(bodyparser.json())
app.use(cors())

// Connect to MongoDB
async function connectDB() {
    try {
        await client.connect();
        console.log("Successfully connected to MongoDB Atlas!");
        return true;
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
}

// Initialize connection
connectDB();

// get password 
app.get('/', async (req, res) => {
    try {
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const findResult = await collection.find({}).toArray();
        res.json(findResult);
    } catch (error) {
        console.error("Error fetching passwords:", error);
        res.status(500).json({ error: "Failed to fetch passwords" });
    }
})

// save password 
app.post('/', async (req, res) => {
    try {
        const password = req.body;
        if (!password || Object.keys(password).length === 0) {
            return res.status(400).json({ error: "Password data is required" });
        }

        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const result = await collection.insertOne(password);
        res.status(201).json({
            success: true,
            result: result
        });
    } catch (error) {
        console.error("Error saving password:", error);
        res.status(500).json({ error: "Failed to save password" });
    }
})

// delete password 
app.delete('/', async (req, res) => {
    try {
        const password = req.body;
        if (!password || Object.keys(password).length === 0) {
            return res.status(400).json({ error: "Password data is required" });
        }

        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const result = await collection.deleteOne(password);
        
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Password not found" });
        }

        res.json({
            success: true,
            result: result
        });
    } catch (error) {
        console.error("Error deleting password:", error);
        res.status(500).json({ error: "Failed to delete password" });
    }
})

// Graceful shutdown
process.on('SIGINT', async () => {
    try {
        await client.close();
        console.log('MongoDB connection closed.');
        process.exit(0);
    } catch (error) {
        console.error('Error closing MongoDB connection:', error);
        process.exit(1);
    }
});

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
})