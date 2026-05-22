type JobCallback = () => void;
declare class BossCron {
    private jobs;
    constructor();
    /**
     * Create a cron job
     */
    schedule(name: string, expression: string, callback: JobCallback): void;
    /**
     * Stop a specific job
     */
    stop(name: string): void;
    /**
     * Start a stopped job
     */
    start(name: string): void;
    /**
     * Delete a job
     */
    destroy(name: string): void;
    /**
     * Get all jobs
     */
    getJobs(): string[];
}

export { BossCron, type JobCallback };
