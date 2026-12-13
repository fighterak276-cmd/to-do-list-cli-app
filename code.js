const fs = require("fs");

     

const db = [];
const checkPoint = [];

      //why this is not updating db??;
    // console.log(db)
const command = process.argv[2];
const task = {
    title: process.argv[3],
    completed: false,
    state : "pending"
}


   if(command === "add") {

 fs.readFile("./db.json", "utf8", (err, data) => {
         if(err) {
             console.error(err);
         }
         checkPoint.push(JSON.parse(data));


         const stringify = JSON.stringify(data);


         if(stringify.slice(0, 2) !== `"[` && stringify.slice(-2) !== `]"`) {
  
             fs.writeFile("./db.json", "[]", "utf8", (err, data) => {
                 if(err) {
                     console.error(err);
                 }
                 //nothing to do here;
                 //
                 fs.readFile("./db.json", "utf8", (err, data) => {
              console.log("before parsing: ", data)
           if(err) {
               console.error(err);
               return;
           }
           console.log("parsed ", data) 
           
          // db.push(...JSON.parse(data));
       
       
               db.push(task);

const updatedData = JSON.stringify(db, null, 2);

       fs.writeFile("./db.json", updatedData, "utf8", (err) => {

           if(err) {
               throw err;
           }

           console.log(`${task.title} was added...`);

       })
     
   });

             })
         }
         
     })


      
 }
  else if(command === "done") {

      fs.readFile("./db.json", "utf8", (err, data) => {
          if(err) {
              throw err;
          }

          const parseData = JSON.parse(data);
          

          db.push(...parseData);
   
          const taskIndex = Number(process.argv[3]) - 1;

          if( !db[taskIndex]) {
              console.log("Task ID must be present!")
          }
          else {
          const markingTask = db[taskIndex];


          markingTask["completed"] = true;
          markingTask["state"] = "finished!";


              const finishedTasks = JSON.stringify(db);

              fs.writeFile("./db.json", finishedTasks, "utf8", (err, data) => {
                  if(err) {
                      console.error(err);
                  }
                  console.log("Finished task has been marked!")
              })


         }
      })
      
  }

  else if(command === "list") {

        console.log(`These are the lists...`);

      fs.readFile("./db.json", "utf8", (err, data) => {

          if(err) {
              throw err;
          }

      const parseData =    JSON.parse(data);
          db.push(...parseData);


          for(let i = 0; i < db.length; i++){
              console.log(i+1, `${db[i]["title"]} ${db[i]["state"]}`);
          }
      })

  }


