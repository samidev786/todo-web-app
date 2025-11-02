let taskInput = document.getElementById("taskInput");
let prioritySelect = document.getElementById("prioritySelect");
let dateInput = document.getElementById("dateInput");
let clearBtn = document.getElementById("clearBtn");
let addBtn = document.getElementById("addBtn");
var taskContainer = document.getElementById("taskContainer");


addBtn.addEventListener("click",()=>{


  var task = taskInput.value;
  var priority = prioritySelect.value;
  var date = dateInput.value;

    if(task != "" && priority != "" && date != ""){
      var taskHtml = `
        <div class="task-div" >
           <div class="check-and-task-div d-flex gap-2 ">
             <input type="checkbox" class='CheckInput' name="" id="CheckInput">
            <p class="task" id=task>${task}</p>
           </div>
            <div class="btn-container">
                <span class="priority-span" id="prioritySpan">${priority}</span>
           <span class="date-span" id="dateSpan">${date}</span>
                <button id="delBtn" class='delBtn'><i class="fas fa-trash"></i></button>
            <button id="editBtn" class='editBtn'><i class="far fa-edit"></i></button>
            </div>
        </div>

        ` 
        
        taskContainer.innerHTML += taskHtml;
      let newPrioritySpan = taskContainer.lastElementChild.firstElementChild.nextElementSibling.firstElementChild;
      
    
        if(prioritySelect.value == "medium"){
        newPrioritySpan.classList.add("yellow")
        }
        else if(prioritySelect.value == "low"){
        newPrioritySpan.classList.add("green")
        }
        else if(prioritySelect.value == "high"){
        newPrioritySpan.classList.add("red")
        }
    
    
        let delBtns = document.querySelectorAll(".delBtn");
        let editBtns = document.querySelectorAll(".editBtn");
        let checkboxes = document.querySelectorAll(".CheckInput");
        
        var delBtnArr = Array.from(delBtns);
        delBtnArr.forEach((delBtn)=>{
         delBtn.addEventListener("click",()=>{
          delBtn.parentElement.parentElement.remove()
         })
        })
        

       let editBtnArr = Array.from(editBtns);
       editBtnArr.forEach((editBtn)=>{
        editBtn.addEventListener("click",()=>{
          var editedTask = prompt("enter task to be edited")
          editBtn.parentElement.parentElement.firstElementChild.firstElementChild.nextElementSibling.innerText = editedTask
        })
        })

            var checkboxArr = Array.from(checkboxes);
        checkboxArr.forEach((checkbox)=>{
        checkbox.addEventListener("change",()=>{
          checkbox.nextElementSibling.classList.toggle("line");
          if(checkbox.checked){
            checkbox.parentElement.parentElement.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling.disabled = true;
            checkbox.parentElement.parentElement.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling.classList.add("disabled")
          }
          else{
            checkbox.parentElement.parentElement.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling.disabled = false;
            checkbox.parentElement.parentElement.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.nextElementSibling.nextElementSibling.classList.remove("disabled")
          }

        })
       })
      

        
    }
    else{
      alert("please fill the required fields")
    }
        

})


clearBtn.addEventListener("click",()=>{
  taskContainer.innerHTML = "";
})




