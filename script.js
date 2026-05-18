const form = document.getElementById('form');
const taskInput = document.getElementById('task');
const taskList = document.getElementById('task-list');
const errorMsg = document.getElementById('error');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let task = taskInput.value.trim();
    
    if (task) {
        const li = document.createElement('li');
        li.textContent = task;
        taskList.appendChild(li);
        taskInput.value = '';
        errorMsg.textContent = 'Your task has been added.';
        errorMsg.style.color = 'green';

        setTimeout(() => {
            errorMsg.textContent = '';
        }, 3000);
    } else {
        errorMsg.textContent = 'Please enter a task.';
        errorMsg.style.color = 'red';
        setTimeout(() => {
            errorMsg.textContent = '';
        }, 3000);
    }
});