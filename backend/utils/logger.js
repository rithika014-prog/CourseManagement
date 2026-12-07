import winston from "winston";
import path from "path";

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp({
            format: "YYYY-MM-DD HH:mm:ss"
        }),
        winston.format.json()
    ),

    transports: [
        // Display logs in terminal
        new winston.transports.Console(),

        // Save all activities in a file
        new winston.transports.File({
            filename: "logs/activity.log"
        })
    ]
});

export default logger;