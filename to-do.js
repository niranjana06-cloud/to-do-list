function showPopup(){
    document.getElementById("popup").style.display = "block";
}
function cancelpopup(){
    document.getElementById("popup").style.display="none";
    document.getElementById("alert").style.display="none";
}
function addTask(){
    let taskinput=document.getElementById("task").value;
    if(taskinput.trim()===""){
        document.getElementById("alert").style.display="block";
        return;
    }
    document.getElementById("alert").style.display="none";
    let list=document.createElement("li");
    list.innerHTML=`
    <div class="d-flex flex-row justify-content-between">
    <input type="checkbox" class="checkbox" onclick="strike(this)">
    <span id="task-text">${taskinput}</span>
    <div>
    <i class="bi bi-trash3 li-icon" onclick="deleteTask(this)"></i>
    </div>
    </div>
    `;
    document.getElementById("tasklist").append(list);
    document.getElementById("task").value = "";
    document.getElementById("popup").style.display="none";
    document.getElementById("notask-msg").style.display="none";
    
    
}
function deleteTask(i){
    i.parentElement.parentElement.parentElement.remove();
    if(document.getElementById("tasklist").children.length===0){
        document.getElementById("notask-msg").style.display="block";
    }
}

function strike(checkbox){
    let taskText = checkbox.parentElement.querySelector("#task-text");
    if(checkbox.checked){
        taskText.style.textDecoration="line-through";
        taskText.style.textDecorationColor="#0d6d9d";
        taskText.style.textDecorationThickness="2px";
    }
    else{
        taskText.style.textDecoration="none";
    }
}
function showdeleteall(){
    document.getElementById("deleteall").style.display="block";
}
function clearAll(){
    document.getElementById("tasklist").innerHTML="";
    document.getElementById("notask-msg").style.display="block";
    document.getElementById("deleteall").style.display="none";
}