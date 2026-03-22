```javascript
document.addEventListener('DOMContentLoaded', function() {
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Fetch tasks from the API
    fetch('/tasks')
        .then(response => response.json())
        .then(tasks => {
            taskList.innerHTML = '';
            tasks.forEach(task => {
                const taskItem = document.createElement('div');
                taskItem.classList.add('task-item');
                taskItem.innerHTML = `
                    <span>${task.title}</span>
                    <span class="${task.completed ? 'completed' : ''}">${task.description}</span>
                    <button class="completeBtn">${task.completed ? 'Undo' : 'Complete'}</button>
                    <button class="deleteBtn">Delete</button>
                `;
                taskList.appendChild(taskItem);

                // Handle task completion
                taskItem.querySelector('.completeBtn').addEventListener('click', function() {
                    completeTask(task.id);
                });

                // Handle task deletion
                taskItem.querySelector('.deleteBtn').addEventListener('click', function() {
                    deleteTask(task.id);
                });
            });
        })
        .catch(error => console.error('Error fetching tasks:', error));

    // Add a new task
    addTaskBtn.addEventListener('click', function() {
        const title = prompt('Enter task title:');
        const description = prompt('Enter task description:');

        if (title && description) {
            createTask(title, description);
        }
    });
});

function createTask(title, description) {
    fetch('/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: title, description: description })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(task => {
        // Add the new task to the taskList
        const taskItem = document.createElement('div');
        taskItem.classList.add('task-item');
        taskItem.innerHTML = `
            <span>${task.title}</span>
            <span class="${task.completed ? 'completed' : ''}">${task.description}</span>
            <button class="completeBtn">${task.completed ? 'Undo' : 'Complete'}</button>
            <button class="deleteBtn">Delete</button>
        `;
        taskList.appendChild(taskItem);

        // Handle task completion
        taskItem.querySelector('.completeBtn').addEventListener('click', function() {
            completeTask(task.id);
        });

        // Handle task deletion
        taskItem.querySelector('.deleteBtn').addEventListener('click', function() {
            deleteTask(task.id);
        });
    })
    .catch(error => console.error('Error creating task:', error));
}

function completeTask(id) {
    fetch(`/tasks/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ completed: !task.completed })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(task => {
        // Update the task in the taskList
        const taskItem = taskList.querySelector(`.task-item-${id}`);
        taskItem.querySelector('.completed').classList.toggle('completed');
    })
    .catch(error => console.error('Error completing task:', error));
}

function deleteTask(id) {
    fetch(`/tasks/${id}`, {
        method: 'DELETE'
    })
    .then(response => {
        if (response.status === 204) {
            // Task deleted successfully
            const taskItem = taskList.querySelector(`.task-item-${id}`);
            if (taskItem) {
                taskItem.remove();
            }
        } else {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
    })
    .catch(error => console.error('Error deleting task:', error));
}
```