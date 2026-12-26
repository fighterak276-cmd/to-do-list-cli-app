const fs = require("fs");
const dbPath = `${__dirname}/db.json`;

function main(): void {
  type Task = {
    title: any;
    completed: boolean;
    status: string;
    id: number;
  };

   
  const db: Task[] = [];
  const commands: string[] = ["add", "list", "done", "remove", "removeall"];
  const [ , , command, ...taskName] = process.argv;
  const taskValue = taskName.join(" ");
  const taskIndex = Number(taskValue) - 1;

  const task: Task = {
    title: taskValue,
    completed: false,
    status: "pending",
    id: 1,
  };



  if(command === undefined) {
       console.log("common must be provided!");
       return;
  }

  if (!commands.includes(command.toLowerCase())) {
    console.log("command not found!");
    return;
  };

  if ( typeof command !== "string" ) {
         
      console.log( "command must be a string" );
      return;
  };

  
  if (command.toLowerCase() === "add") {
     // still need input validation here. 
        console.log("taskName: ", taskName); 

       if(taskName.length === 0) {

           console.log("Task name must be provided!");
           return;
       };


       if(typeof taskName[0] !== "string") {
           
           console.log("Task name must be a string!");
           return;
       };


     
      fs.readFile(dbPath, "utf8", (err: any, data: string) => {
          if(err) {
            console.error(err);
            return;
          }
            
         // Check if data from db.json is "[]" or not then write stringified data to db.json.
          const parsedDataToCheck = JSON.parse(data);
        console.log("parsedData", parsedDataToCheck);
       
      if(!Array.isArray(parsedDataToCheck)) {
            
             fs.writeFile(dbPath, "[]", "utf8", (err: any, data: string) => {

                 if(err) {
                    
                     console.error(err);
                     return;
                  };
                console.log("Invalid data has been fixed")  

             });
           };

        
           // read the db.json and parse it then and push them using "...".
            fs.readFile(dbPath, "utf8", (err: any, data: string) => {
                 
                if(err) {
                   console.error(err);
                };

                const parsedDataToPush = JSON.parse(data);
                db.push(...parsedDataToPush);
                
             task.id = db.length === 0
             ? 1 : Math.max(...db.map((taskId) => taskId.id)) + 1;

                 db.push(task);
                 
                const stringifyToDb = JSON.stringify(db);

                fs.writeFile(dbPath, stringifyToDb, "utf8", (err: any, data: string) => {
                      
                    if(err) {
                       console.error(err); 
                    };
                    console.log(`"The task ${task.title} has been added to the list!"`)

                });
            });

      });


  }; //end of add block;

  if(command.toLowerCase() === "done") {

      if(Number(taskValue) < 0) {

           console.log("Invalid task ID!");
      }
         
      fs.readFile(dbPath, "utf8", (err: any, data: string) => {

          if(err) {
            console.error(err);
          };

          const parsedDataToDone = JSON.parse(data);
          db.push(...parsedDataToDone);




                  db[taskIndex].completed = true;
                  db[taskIndex].status = "finished";

                  console.log("Updated db", db);

                  const stringifyToDone = JSON.stringify(db);

       fs.writeFile(dbPath, stringifyToDone, "utf8", (err:any, data: string) => {
           
           if(err) {
               console.error(err);
               return;
           }
           console.log(`"${db[taskIndex].title} has been marked as finished!"`)

       })

               });
           }; // end of done function;

  if(command.toLowerCase() === "remove") {


      fs.readFile(dbPath, "utf8", (err: any, data: string) => {
           
          if(err) {
            console.error(err);
            return;
          }
    
          const parsedDataToRemove = JSON.parse(data);

          db.push(...parsedDataToRemove);

          if(db.length === 0) {
            console.log("There is no task to remove");
            return;
          };
// need to fix.
          if(typeof taskValue === undefined) {
             
              console.log("The task ID must be provided!");
              return;
          };


          if( taskValue === "all") {
                while(db.length > 0) {
                  
                    db.splice(0, 1);
                    
                }
                console.log("All the tasks have been removed!");
          }

      const deletedTask =  db.splice( Number(taskValue) -1 , 1);


          const stringifyToRemove = JSON.stringify(db);


          fs.writeFile(dbPath, stringifyToRemove, "utf8", (err: any, data: string) => {

              if(err) {
                console.error(err);
                return;
              };

              if(db.length === 0) {
                 return;
              };

              console.log(`"${deletedTask[0].title} has been removed from the list!"`);

              if(db.length === 0) {
                console.log("The list is empth now!");
              };
          })
      }) 
  }

  if(command.toLowerCase() === "list") {
        
          
       fs.readFile(dbPath, "utf8", (err: any, data: string) => {

            if(err) {
               console.error(err);
               return;
            };

            const parsedDataToList = JSON.parse(data);

            db.push(...parsedDataToList);

     if(db.length === 0) {

         console.log("The list is empty");
     };

        for(let i = 0; i < db.length; i++)  {
          
            console.log(`${i + 1} -- ${db[i].title}`)
        }
            
         })// the end of read function; 
   }
}
main();
