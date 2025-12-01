const tasks = [];

while(true){
    // asking for user input
    let task = prompt("Enter a tasj (or type 'done' to finish");
    // check if user input is done or Done or DONE
    if(task.toLowerCase() == 'done'){
        break;
    }
    tasks.push(task) //adding user input to tasks
}

// To display tasks
console.log("Your Todo List");
// tasks.forEach((task, index) =>{
//     console.log(`${index + 1}. ${task}`)
// });

for(let i = 0; i < tasks.length ; i++){
    console.log(`${i + 1}. ${tasks[i]}`);
}