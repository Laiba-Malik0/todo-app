 var input = document.getElementById("taskInput");
        var taskList = document.getElementById("taskList");

        function addTask() {
            var taskText = input.value.trim();
            if (taskText === "") {
                alert("Opps!!you forgot to enter your task");
                return;
            }

            var li = document.createElement("li");

            // text span
            var span = document.createElement("span");
            span.textContent = taskText;

            // complete toggle
            span.onclick = function () {
                li.classList.toggle("completed");
            };

            // button group
            var btnGroup = document.createElement("div");
            btnGroup.className = "btn-group";

            // edit button
            var editBtn = document.createElement("button");
            editBtn.innerHTML = "<i class='fa-solid fa-pen fa-lg'></i>";
            editBtn.className = "edit-btn";
            editBtn.onclick = function (e) {
                e.stopPropagation();
                var newText = prompt("Edit task:", span.textContent);
                if (newText !== null && newText.trim() !== "") {
                    span.textContent = newText.trim();
                }
            };

            // delete button
            var delBtn = document.createElement("button");
            delBtn.innerHTML = "<i class='fa-solid fa-trash fa-lg'></i>";
            delBtn.className = "delete-btn";
            delBtn.onclick = function (e) {
                e.stopPropagation();
                taskList.removeChild(li);
            };

            btnGroup.appendChild(editBtn);
            btnGroup.appendChild(delBtn);

            li.appendChild(span);
            li.appendChild(btnGroup);
            taskList.appendChild(li);

            input.value = "";
        }
//eneter event to add taske

       input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});