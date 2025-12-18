const input = document.getElementById('list-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

const saved = localStorage.getItem('Todos');
const todos = saved? JSON.parse(saved) : [];

function saveMyList () {
    localStorage.setItem('todos', JSON.stringify(todos));
}

