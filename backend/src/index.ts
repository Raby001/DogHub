import express from 'express';
import 'dotenv/config';
import ConnectDB from '../configs/db.config.js'
import authRoute from '../routes/auth.route.js'

const app = express();
const PORT = process.env.PORT || 3001;

// Accept JSON input
app.use(express.json());

// Connect with database
ConnectDB;

// connect with routes

app.use("/doghub", authRoute)
app.get("/doghub", (req, res) => {
    res.status(200).json({hmm: "hello"});
})

// Start server
app.listen(PORT, () => {
    console.log(`App is working on PORT ${PORT}`);
});

