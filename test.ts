import { BossCron } from "./src/index.js";

const scheduler = new BossCron();

/**
 * Every day at 2 AM
 */
scheduler.schedule(
  "night-backup",
  "0 2 * * *",
  () => {
    console.log("Running backup at 2 AM");
  }
);

/**
 * Every 5 seconds
 */
scheduler.schedule(
  "testing-job",
  "*/5 * * * * *",
  () => {
    console.log("Running every 5 seconds");
  }
);

console.log("Active Jobs:");
console.log(scheduler.getJobs());