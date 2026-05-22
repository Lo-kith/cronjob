import cron, { ScheduledTask } from "node-cron";

export type JobCallback = () => void;

export class BossCron {
  private jobs: Map<string, ScheduledTask>;

  constructor() {
    this.jobs = new Map();
  }

  /**
   * Create a cron job
   */
  schedule(
    name: string,
    expression: string,
    callback: JobCallback
  ) {
    if (this.jobs.has(name)) {
      throw new Error(`Job "${name}" already exists`);
    }

    const task = cron.schedule(expression, () => {
      console.log(`[${name}] Job started`);
      callback();
    });

    this.jobs.set(name, task);

    console.log(`Job "${name}" scheduled with "${expression}"`);
  }

  /**
   * Stop a specific job
   */
  stop(name: string) {
    const job = this.jobs.get(name);

    if (!job) {
      throw new Error(`Job "${name}" not found`);
    }

    job.stop();

    console.log(`Job "${name}" stopped`);
  }

  /**
   * Start a stopped job
   */
  start(name: string) {
    const job = this.jobs.get(name);

    if (!job) {
      throw new Error(`Job "${name}" not found`);
    }

    job.start();

    console.log(`Job "${name}" started`);
  }

  /**
   * Delete a job
   */
  destroy(name: string) {
    const job = this.jobs.get(name);

    if (!job) {
      throw new Error(`Job "${name}" not found`);
    }

    job.stop();

    this.jobs.delete(name);

    console.log(`Job "${name}" destroyed`);
  }

  /**
   * Get all jobs
   */
  getJobs() {
    return [...this.jobs.keys()];
  }
}