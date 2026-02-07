let todo = [];

let req = prompt("Enter the task that you want to perform\n push\n list\n delete\n quit\n");

while(true){
    if(req == "quit"){
        console.log("Quiting the app");
        break;
    }

    else if(req == "list"){
        console.log("-------------------------------");
        for(let i = 0;i<todo.length;i++){
            console.log(i, todo[i]);
        }
         console.log("-------------------------------");

    }
    else if(req == "push"){
        let add = prompt("What are the things that you want to push");
        todo.push(add);
        console.log("Task added successfully");
       
    }

    else if(req == "delete"){
        let idx = prompt("Enter the task you want to delete");
        todo.splice(idx,1);

        console.log("Task deleted");

    }
    else{
        console.log("wrong request");
    }

    req = prompt("Enter the task that you want to perform\n push\n list\n delete\n quit\n");

}