const fs = require("fs");

const { argv } = require("node:process");

const db = [];
const command = process.argv[2];
const task = {
    title: process.argv[3],
    completed: false
}



   if(command === "add") {

       fs.readFile("./db.json", "utf8", (err, data) => {

           if(err) {
               console.error(err);
               return;
           }

           db.push(...JSON.parse(data));
       
       
               db.push(task);

const updatedData = JSON.stringify(db, null, 2);

       fs.writeFile("./db.json", updatedData, "utf8", (err) => {

           if(err) {
               throw err;
           }

           console.log(`${task.title} was added...`);

       })
     
   });


 }
  else if(command === "done") {

      fs.readFile("./db.json", "utf8", (err, data) => {
          if(err) {
              throw err;
          }

          const parseData = JSON.parse(data);

          db.push(parseData);
          console.log(parseData)

          db[process.argv[3] - 1]["completed"] = true;

          fs.writeFile("./db.json", parseData, "utf8", (err, data) => {

              if(err) {
                  console.error(err);
              }

               console.log(db)
          })
      })

      
  }

  else if(command === "list") {

        console.log(`These are the lists...`);

      fs.readFile("./db.json", "utf8", (err, data) => {

          if(err) {
              throw err;
          }

      const parseData =    JSON.parse(data);
          db.push(parseData);

          console.log(db)

          for(let i = 0; i < db[0].length; i++){
              console.log(i+1, db[0][i]["title"]);
          }
      })

  }


