const todoArr = [];

function renderTodo(){
    let todoListHTML = ''; 

    for(let i = 0; i < todoArr.length; i++){
        const value = todoArr[i];
        const dateValue = document.querySelector('.start-date').value;
        const html = `
            <div>${value}</div> 
            <div>${dateValue}</div> 
            <button onclick="
                todoArr.splice(${i}, 1);
                renderTodo();
                " 
                class="delete-todo">
                Delete
            </button>`;
        todoListHTML += html;
    }
    document.querySelector('.display-todo').innerHTML = todoListHTML;
}

function todoadd(){
    const todoitem = document.querySelector('.todo-input');
    const todoname = todoitem.value;
    todoArr.push(todoname);
    console.log(todoArr);
    todoitem.value = ''; //clears the input after add.
    renderTodo();
}