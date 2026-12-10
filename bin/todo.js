#!usr/bin/env node


const commands = [
     
     "add",
     "update",
     "delete",
     "mark-in-progress",
     "mark-done",
     "list",
     "list-done",
     "list-todo",
     "list-in-progress",       
];

   const command = process.argv[2];


         if(commands.includes(command)){
         
         console.log('valid command:', command)
}else{
     console.log('Unknown command:', command);
}
