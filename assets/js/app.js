const cl = console.log;

const todoForm = document.getElementById('todoForm')
const todoList = document.getElementById('todoList')
const todoInput = document.getElementById('todoInput')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')

let todosArr = [
    {
        todoItem : "HTML",
        todoId : "44"
    },
    {
        todoItem : "CSS",
        todoId : "33"
    },
    {
        todoItem : "Array",
        todoId : "55"
    },
    {
        todoItem : "Object",
        todoId : "99"
    }
]

function onTodoAdd(eve){
    eve.preventDefault()
    let todoObj ={
        todoItem : todoInput.value,
        todoId : Date.now().toString()
    }
    todosArr.push(todoObj)
    todoForm.reset()
    // cl(todoObj.todoItem)
    
    let li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between align-items-center'
    li.setAttribute('id', todoObj.todoId)
    li.innerHTML = `<strong>${todoObj.todoItem}</strong>
                <div>
                    <i onClick="editTodo(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                    <i onClick="deleteTodo(this)" role="button" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                </div>`
    todoList.append(li)
}

function read (arr){
    let result =  ``
    arr.forEach(ele=>{
        result +=`
            <li class="list-group-item d-flex justify-content-between align-items-center" id=${ele.todoId}>
                <strong>${ele.todoItem}</strong>
                <div>
                    <i onClick="editTodo(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                    <i onClick="deleteTodo(this)" role="button" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                </div> 
            </li>`
    });
    todoList.innerHTML=result
}
read(todosArr)

function deleteTodo (ele){
    let removeId = ele.closest('li').id
    let getConformation = confirm (`Are you sure,you want to remove todo Id ${removeId} `)
    if(getConformation){
        let getIndex = todosArr.findIndex(t => t.todoId == removeId);
        todosArr.splice(getIndex, 1)

        ele.closest('li').remove()
    }
}

function editTodo (ele){
    let editId = ele.closest('li').id;
    cl(editId);

    let editObj = todosArr.find(t=> t.todoId === editId)
    cl(editObj)

    todoInput.value = editObj.todoItem
    updateId = editId

    updateTodoBtn.classList.remove('d-none')
    addTodoBtn.classList.add('d-none')
}

function updateTodo (){
    let updateObj = todosArr.find(t => t.todoId === updateId)

    if(updateObj.todoItem !==todoInput.value){
        updateObj.todoItem= todoInput.value
    }

    document.getElementById(updateId).querySelector('strong').innerText = updateObj.todoItem
    todoForm.reset()

    updateTodoBtn.classList.add('d-none')
    addTodoBtn.classList.remove('d-none')
}

todoForm.addEventListener('submit',onTodoAdd)
updateTodoBtn.addEventListener('click',updateTodo)