const todoform = document.getElementById('todoform');
const todosContainer = document.getElementById('todosContainer');
const inputControl = document.getElementById('inputControl');
const titleupdate = document.getElementById('titleupdate');
const addbtn = document.getElementById('addbtn');
const updatebtn = document.getElementById('updatebtn')

let todoarr = [];

// let todoarr = [
//     {
//         todoItem: 'Java',
//         todoId : 123
//     },
//     {
//         todoItem: 'Angular',
//         todoId : 124
//     }
// ]
// localStorage.setItem('todoarr',JSON.stringify(todoarr))

if (localStorage.getItem('todoarr')) {
    todoarr = JSON.parse(localStorage.getItem('todoarr'))
}

console.log(todoarr)

//1)Read/////////////////////////////////////////

function readItem(arr) {
    let result = ''
    arr.forEach((ele) => {
        result += `
                 <li class="list-group-item d-flex justify-content-between" id = ${ele.todoId}>
                    <strong>${ele.todoItem}</strong>
                  <div>
                      <button class="btn btn-sm btn-primary btn-outline-primary" onclick=onEdit(this)>Edit-Skill</button>
                     <button class="btn btn-sm btn-danger btn-outline-danger" onclick=onDelete(this)>Delete-Skill</button>
                  </div>
                </li>
                `
    })
    todosContainer.innerHTML = result;
}

readItem(todoarr)

//2)Create //////////////////////
function ontodoCreate(eve) {
    eve.preventDefault()
    let obj = {
        todoItem: inputControl.value,
        todoId: crypto.randomUUID()
    }
    todoform.reset()
    todoarr.unshift(obj)
    localStorage.setItem('todoarr', JSON.stringify(todoarr))
    console.log(todoarr)

    let li = document.createElement('li')
    li.classList.add("list-group-item", "d-flex", "justify-content-between")
    li.id = obj.todoId
    li.innerHTML = `
                    <strong>${obj.todoItem}</strong>
                  <div>
                      <button class="btn btn-sm btn-primary btn-outline-primary" onclick = onEdit(this)> Edit-Skill </button>
                      <button class="btn btn-sm btn-danger btn-outline-danger" onclick = onDelete(this)> Delete-Skill </button>
                  </div>
                    `
    todosContainer.prepend(li)

}

//3) Delete / Remove

function onDelete(ele) {
    let deleteid = ele.closest('li').id
    console.log(deleteid)
    let removeindex = todoarr.findIndex((ele) => ele.todoId === deleteid)
    todoarr.splice(removeindex, 1)
    localStorage.setItem('todoarr', JSON.stringify(todoarr));
    ele.closest('li').remove()
}

//4)Update/Edit
function onEdit(ele) {
    let editid = ele.closest('li').id
    localStorage.setItem('editid', editid)
    let editobj = todoarr.find((ele) => ele.todoId === editid)
    console.log(editobj)
    inputControl.value = editobj.todoItem
    updatebtn.classList.remove('d-none')
    addbtn.classList.add('d-none')
    titleupdate.innerText = 'Update Todo Item'
}


//update

function onUpdateItem() {
    let editedId = localStorage.getItem('editid');
    console.log(editedId)

    editedObj = {
        todoItem: inputControl.value,
        todoId: editedId
    }
    console.log(editedObj)
    todoform.reset()
    let getIndex = todoarr.findIndex((ele) => ele.todoId === editedId)
    todoarr[getIndex] = editedObj;
    localStorage.setItem('todoarr', JSON.stringify(todoarr))
    updatebtn.classList.add('d-none')
    addbtn.classList.remove('d-none')
    titleupdate.innerText = 'Add Todo Item'
    let li = document.getElementById(editedId)
    li.querySelector('strong').innerText = editedObj.todoItem;
}


updatebtn.addEventListener('click', onUpdateItem)
todoform.addEventListener('submit', ontodoCreate)
