document.getElementById("addTask").onclick = function () {
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  const taskDiv = document.createElement("div");
  taskDiv.className = "task";

  const taskText = document.createElement("span");
  taskText.textContent = taskInput.value;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";

  deleteBtn.onclick = function () {
    taskList.removeChild(taskDiv);
  };

  taskDiv.appendChild(taskText);
  taskDiv.appendChild(deleteBtn);
  taskList.appendChild(taskDiv);

  taskInput.value = "";
};
