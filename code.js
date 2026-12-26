const fs = require("fs");
const taskValidation = require("./taskValidation.js");

const db = [];
const commands = ["add", "list", "remove", "done"];
 const [ , , command, ...taskName] = process.argv;
  const taskValue = taskName.join(" ");
const task = {
  title: taskValue,
  completed: false,
  state: "pending",
};

if (!commands.includes(command)) {
  console.log("command not found!");
  return;
}
// add function!!
if (command === "add") {
  const error = taskValidation(task.title);
  if (error) {
    console.log(error);
    return;
  }

  fs.readFile("./db.json", "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }

    const value = JSON.parse(data);
    console.log("value is: ", value);

    if (!Array.isArray(value)) {
      fs.writeFile("./db.json", "[]", "utf8", (err, data) => {
        if (err) {
          console.error(err);
          return;
        }
        console.log("Changed the invalid input in data base!");

        fs.readFile("./db.json", "utf8", (err, data) => {
          if (err) {
            console.error(err);
            return;
          }
          const parsedData = JSON.parse(data);
          db.push(...parsedData); // ... is not to push an empty array when db.json contains "[]"
          db.push(task);
          console.log("db: ", db);
          console.log("parsed Data: ", parsedData);

          const stringify = JSON.stringify(db);
          console.log(stringify);

          fs.writeFile("./db.json", stringify, "utf8", (err, data) => {
            if (err) {
              console.error(err);
              return;
            }
            console.log(`The task ${task.title} has been added!`);
          });
        });
      });
    } else {
      fs.readFile("./db.json", "utf8", (err, data) => {
        if (err) {
          conosle.error(err);
          return;
        }
        const parsedData = JSON.parse(data);
        db.push(...parsedData); // ... is not to push an empty array when db.json contains "[]"
        db.push(task);
        console.log("db: ", db);
        console.log("parsed Data: ", parsedData);

        const stringify = JSON.stringify(db);
        console.log(stringify);

        fs.writeFile("./db.json", stringify, "utf8", (err, data) => {
          if (err) {
            console.error(err);
            return;
          }
          console.log(`The task ${task.title} has been added!`);
        });
      });
    } // end of Array.isArray if statement.
  }); //done function!!
} else if (command === "done") {
  if (task.title === undefined) {
    console.log("Task ID must present!");
    return;
  }

  if (!Number.isInteger(Number(task.title))) {
    console.log("Task ID must be a Number!");
    return;
  }

  fs.readFile("./db.json", "utf8", (err, data) => {
    if (err) {
      throw err;
    }

    const parseData = JSON.parse(data);

    db.push(...parseData);

    const taskIndex = Number(task.title) - 1;

    if (taskIndex < 0) {
      console.log("Invalid ID!!");
      return;
    }

    if (!db[taskIndex]) {
      console.log("Task ID must be a Number!");
    } else {
      const markingTask = db[taskIndex];

      markingTask["completed"] = true;
      markingTask["state"] = "finished!";

      const finishedTasks = JSON.stringify(db);

      fs.writeFile("./db.json", finishedTasks, "utf8", (err, data) => {
        if (err) {
          console.error(err);
          return;
        }
        console.log("Finished task has been marked!");
      });
    }
  }); // list function!!
} else if (command === "list") {
  fs.readFile("./db.json", "utf8", (err, data) => {
    if (err) {
      throw err;
    }
    const parsedData = JSON.parse(data);
    db.push(...parsedData);
    //  need to add validation or a function for empty list
    if (db.length === 0) {
      console.log("The list is empty!");
      return;
    }
    console.log("These are the lists... ");

    for (let i = 0; i < db.length; i++) {
      console.log(i + 1, `-- ${db[i]["title"]} -- ${db[i]["state"]}`);
    }
  }); // remove function!!
} else if (command === "remove") {
  if (task.title === undefined) {
    console.log("Task ID must be provided!");
    return;
  }

  fs.readFile("./db.json", "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    if (isNaN(Math.floor(task.title))) {
      console.log("Task ID must be a number!");
      return;
    }
    const parsedData = JSON.parse(data);

    db.push(...parsedData);

    if (task.title <= 0 || task.title > db.length) {
      console.log("Invalid ID!");
      return;
    }

 const deletedTask =  db.splice(task.title - 1, 1);
      console.log("deletedtask", deletedTask)

    const stringify = JSON.stringify(db);

    fs.writeFile("./db.json", stringify, "utf8", (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
         console.log(db);
      console.log(`"The task ${deletedTask[0].title} has beem removed!"`);
      if (db.length !== 0) {
        console.log("Here is the updated list... ");
        console.log(...db);
      } else {
        console.log("The list is empty now!");
      }
    });
  });
}
