let todoList = [
    {item:'',
     dueDate:'',
},
];
show();
function getText(){
    let inputElement = document.querySelector('#todo-input');
    let inputDate = document.querySelector('#todo-date');
    let todoItem = inputElement.value;
    let toDate = inputDate.value;
    todoList.push({item:todoItem,dueDate:toDate});
    console.log(todoList);
    inputElement.value ='';
    inputDate.value = '';
    show();
}
function show(){
    let displayElement = document.querySelector('#todo-items');
    let newHtml ='';
    for(let i = 0; i< todoList.length; i++){
    let {item,dueDate}= todoList[i];
        newHtml+=`
        <div>
        <spann style="margin-left:20px;">${item}</span>
        <span style="margin-left:140px;">${dueDate}</span>
        <button style = "background-color:red;color:white;border:none;border-radius:20%; width:auto;height:auto;
        margin-left:auto;" onclick="todoList.splice(${i}, 1);show();">Delete</button>
        </div>
        `;
    }
    displayElement.innerHTML = newHtml;

}