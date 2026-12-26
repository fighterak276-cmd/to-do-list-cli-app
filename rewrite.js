"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("fs");
function main() {
    const db = [];
    const commands = ["add", "list", "done", "remove"];
    const command = process.argv[2];
    const task = {
        title: process.argv[3],
        completed: false,
        status: "pending",
        id: 1,
    };
    if (!commands.includes(command)) {
        console.log("command not found!");
        process.exitCode = 1;
        return;
    }
}
main();
