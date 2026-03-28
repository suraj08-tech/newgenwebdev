const fs = require("fs");
const express = require("express");
const filePath = "./tasks.json";

// Load tasks
function loadTasks() {
  try {
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Save tasks
function saveTasks(tasks) {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}

// Add task
function addTask(task) {
  const tasks = loadTasks();
  tasks.push({ title: task, completed: false });
  saveTasks(tasks);
  console.log("Task added:", task);
}

// List tasks
function listTasks() {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log("No tasks found");
    return;
  }
  tasks.forEach((t, i) => {
    console.log(`${i + 1}. ${t.title}`);
  });
}

// Commands
const command = process.argv[2];
const argument = process.argv[3];

console.log("Running file..."); // debug

if (command === "add") {
  console.log("Calling addTask...");
  addTask(argument);
} else if (command === "list") {
  listTasks();
} else {
  console.log("Use: add / list");
}