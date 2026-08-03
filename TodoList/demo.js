document.addEventListener("DOMContentLoaded", () => {
  // 1. Don't run this JavaScript until the whole HTML page is loaded
  const todoInput = document.getElementById("todo-input"); // 2. grab the elements
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || []; // 3. get the tasks from localStorage, if there are no tasks, initialize an empty array

  tasks.forEach((task) => renderTask(task)); // 4. render the tasks on the page

  addTaskButton.addEventListener("click", () => {
    //5. add the event listener to the button
    const taskText = todoInput.value.trim(); //trim to remove whitespace
    if (taskText === "") return; //if the input is empty, return

    const newTask = {
      // 7. create a new task
      id: Date.now(), //use timestamp as unique id
      text: taskText, //store the task text
      completed: false,
    };
    tasks.push(newTask); // 8. add the new task into the array
    saveTasks();
    renderTask(newTask);
    todoInput.value = ""; //clear input
    console.log(tasks); //print the task to the console
  });

  function renderTask(task) {
    //9. render the task on the page
    const li = document.createElement("li"); // 10. empty list item
    li.setAttribute("data-id", task.id); //set id for the task
    if (task.completed) li.classList.add("completed"); //if the task is completed, add the completed class.
    li.innerHTML = `  
    <span>${task.text}</span>
    <button>delete</button>
    `;
    //if and only the task is complete you can delete it !
    //li.inner HTML - put the html code inside the list .
    //it becomes : <li><span>Learn JavaScript</span><button>delete</button> </li>
    //span - container for text
    //The backticks ` ` allow JavaScript variables to be inserted into strings.

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed; //make false - into - true !
      li.classList.toggle("completed");
      saveTasks();
    });
    // cross the task and uncross the task by clicking on it, but if you click on the delete button, it will delete the task without crossing it first.

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); //prevent the togggle event since both the events operate on same (" li" ).
      tasks = tasks.filter((t) => t.id !== task.id); //remove the task from the array
      // filter - creates a new array with all elements that pass the test implemented by the provided function. Here, it creates a new array that includes all tasks except the one with the matching id.
      //t represents each task in the array one by one
      //task.id - the id of the task we want to delete
      li.remove();
      saveTasks();
    });

    todoList.appendChild(li);
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
