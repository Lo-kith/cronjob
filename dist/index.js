"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  BossCron: () => BossCron
});
module.exports = __toCommonJS(index_exports);
var import_node_cron = __toESM(require("node-cron"));
var BossCron = class {
  jobs;
  constructor() {
    this.jobs = /* @__PURE__ */ new Map();
  }
  /**
   * Create a cron job
   */
  schedule(name, expression, callback) {
    if (this.jobs.has(name)) {
      throw new Error(`Job "${name}" already exists`);
    }
    const task = import_node_cron.default.schedule(expression, () => {
      console.log(`[${name}] Job started`);
      callback();
    });
    this.jobs.set(name, task);
    console.log(`Job "${name}" scheduled with "${expression}"`);
  }
  /**
   * Stop a specific job
   */
  stop(name) {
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
  start(name) {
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
  destroy(name) {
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
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BossCron
});
