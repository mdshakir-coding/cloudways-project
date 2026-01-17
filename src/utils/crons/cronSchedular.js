import cron from "node-cron";
import logger from "../logger.js";


let counter = 1;

// 2 Second 
cron.schedule(" */2 * * * * *", async () => {
    logger.info(`🚀 Cron started : ${counter}`);
    counter++;
 
});

// 1 Hour 
// cron.schedule("0 0 */1 * * *", async () => {
//     logger.info(`🚀 Cron started : ${counter}`);
//     counter++;

// });

// 1 Minute
// cron.schedule("0 * * * * *", async () => {
//     logger.info(`🚀 Cron started : ${counter}`);
//     counter++;
// });


