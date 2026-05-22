# Traceflow Cron

Lightweight and simple cron scheduler for Node.js & TypeScript.

Built on top of `node-cron` with a clean developer-friendly API.

---

## Installation

```bash
npm install traceflow-cron
```

---

## Features

* Simple cron scheduling
* TypeScript support
* Multiple job management
* Start / Stop jobs
* Lightweight
* Easy integration

---

## Usage

### Basic Example

```ts
import { TraceflowCron } from "traceflow-cron";

const cron = new TraceflowCron();

cron.schedule(
  "daily-task",
  "0 2 * * *",
  () => {
    console.log("Runs every day at 2 AM");
  }
);
```

---

## Cron Expression Format

```txt
* * * * *
| | | | |
| | | | └─ Day of week
| | | └── Month
| | └──── Day
| └────── Hour
└──────── Minute
```

---

## Examples

### Every Day at 2 AM

```ts
cron.schedule(
  "night-job",
  "0 2 * * *",
  () => {
    console.log("Night task");
  }
);
```

---

### Every 5 Seconds

```ts
cron.schedule(
  "test-job",
  "*/5 * * * * *",
  () => {
    console.log("Runs every 5 seconds");
  }
);
```

---

### Every Monday at 9 AM

```ts
cron.schedule(
  "weekly-report",
  "0 9 * * 1",
  () => {
    console.log("Weekly report");
  }
);
```

---

## API

### schedule(name, expression, callback)

Create a new cron job.

```ts
cron.schedule(
  "backup",
  "0 0 * * *",
  () => {}
);
```

| Parameter  | Type     | Description         |
| ---------- | -------- | ------------------- |
| name       | string   | Unique job name     |
| expression | string   | Cron expression     |
| callback   | function | Function to execute |

---

### stop(name)

Stop a running job.

```ts
cron.stop("backup");
```

---

### start(name)

Restart a stopped job.

```ts
cron.start("backup");
```

---

### destroy(name)

Remove a job completely.

```ts
cron.destroy("backup");
```

---

### getJobs()

Get all registered jobs.

```ts
console.log(cron.getJobs());
```

---

## TypeScript Support

Fully typed with declaration files included.

---

## License

MIT

---

## Author

Built with ❤️ by Lokith
