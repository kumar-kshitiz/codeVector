import express from 'express';
import 'dotenv/config';
import app from './app.js';
import getPgVersion from './db/db.js';

const port = process.env.PORT;

const startServer = async () => {
    try {
        await getPgVersion();

        app.listen(port, () => {
            console.log(`${port} is listening`);
        });
    }
    catch (err) {
        console.log("Error occured",err);
    }
};

startServer();