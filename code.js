const fs = require("fs");

const db = [];

//why this is not updating db??;
// console.log(db)
const command = process.argv[2];
const task = {
  title: process.argv[3],
  completed: false,
  state: "pending",
};

if (command === "add") {
  if (task.title === undefined) {
    console.log("Task name must be present");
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
  });
} else if (command === "done") {
  fs.readFile("./db.json", "utf8", (err, data) => {
    if (err) {
      throw err;
    }

    const parseData = JSON.parse(data);

    db.push(...parseData);

    const taskIndex = Number(process.argv[3]) - 1;

    if (!db[taskIndex]) {
      console.log("Task ID must be present!");
    } else {
      const markingTask = db[taskIndex];

      markingTask["completed"] = true;
      markingTask["state"] = "finished!";

      const finishedTasks = JSON.stringify(db);

      fs.writeFile("./db.json", finishedTasks, "utf8", (err, data) => {
        if (err) {
          console.error(err);
        }
        console.log("Finished task has been marked!");
      });
    }
  });
} else if (command === "list") {
  console.log(`These are the lists...`);

  //  need to add validation or a function for empty list

  fs.readFile("./db.json", "utf8", (err, data) => {
    if (err) {
      throw err;
    }

    const parseData = JSON.parse(data);
    db.push(...parseData);

    for (let i = 0; i < db.length; i++) {
      console.log(i + 1, `${db[i]["title"]} ${db[i]["state"]}`);
    }
  });
}
