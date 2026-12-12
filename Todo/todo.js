const todoArr = JSON.parse(localStorage.getItem('savedItems')) || [];

function saveToStorage(){
    localStorage.setItem('savedItems', JSON.stringify(todoArr));
}

function renderTodo(){
    let todoListHTML = '';
    todoArr.forEach(
        function(todoObject, index){
        const {name, dueDate} = todoObject;
        const html = `
            <div>${name}</div> 
            <div>${dueDate}</div> 
            <button onclick="
                todoArr.splice(${index}, 1);
                saveToStorage();
                renderTodo();
                " 
                class="delete-todo">
                Delete
            </button>`;
        todoListHTML += html;
        }
    );
    // for(let i = 0; i < todoArr.length; i++){
    //     const {name, dueDate} = todoArr[i];
    //     const html = `
    //         <div>${name}</div> 
    //         <div>${dueDate}</div> 
    //         <button onclick="
    //             todoArr.splice(${i}, 1);
    //             saveToStorage();
    //             renderTodo();
    //             " 
    //             class="delete-todo">
    //             Delete
    //         </button>`;
    //     todoListHTML += html;
    // }
    document.querySelector('.display-todo').innerHTML = todoListHTML;
}

function todoadd(){
    const todoitem = document.querySelector('.todo-input');
    const dateInput = document.querySelector('.start-date');
    const name = todoitem.value;
    const dueDate = dateInput.value;
    todoArr.push({name: name,dueDate: dueDate});
    console.log(todoArr);
    todoitem.value = ''; //clears the input after add.
    saveToStorage();
    renderTodo();
    
}

renderTodo();