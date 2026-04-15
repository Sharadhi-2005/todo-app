document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // Load todos from localStorage
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Render todos
    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = 'todo-item';

            const span = document.createElement('span');
            span.className = 'todo-text';
            span.textContent = todo.text;
            if (todo.completed) {
                span.classList.add('completed');
            }

            const editBtn = document.createElement('button');
            editBtn.className = 'btn edit-btn';
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => editTodo(index);

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteTodo(index);

            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    // Add todo
    function addTodo() {
        const text = todoInput.value.trim();
        if (text) {
            todos.push({ text, completed: false });
            todoInput.value = '';
            saveTodos();
            renderTodos();
        }
    }

    // Edit todo
    function editTodo(index) {
        const li = todoList.children[index];
        const span = li.querySelector('.todo-text');
        const editBtn = li.querySelector('.edit-btn');

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'edit-input';
        input.value = todos[index].text;

        const saveBtn = document.createElement('button');
        saveBtn.className = 'btn save-btn';
        saveBtn.textContent = 'Save';
        saveBtn.onclick = () => saveEdit(index, input.value);

        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn cancel-btn';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.onclick = () => renderTodos();

        li.innerHTML = '';
        li.appendChild(input);
        li.appendChild(saveBtn);
        li.appendChild(cancelBtn);
    }

    // Save edit
    function saveEdit(index, newText) {
        if (newText.trim()) {
            todos[index].text = newText.trim();
            saveTodos();
        }
        renderTodos();
    }

    // Delete todo
    function deleteTodo(index) {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    }

    // Save to localStorage
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Event listeners
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    // Initial render
    renderTodos();
});