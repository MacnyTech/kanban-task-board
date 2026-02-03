// Kanban Task Board JavaScript

// Initialize sample tasks
const sampleTasks = {
    todo: ['Setup project structure', 'Design UI mockups'],
    inprogress: ['Implement HTML layout', 'Add CSS styling'],
    done: ['Initialize git repository']
};

// Render tasks on page load
document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});

function renderTasks() {
    Object.keys(sampleTasks).forEach(column => {
        const container = document.getElementById(`${column}-tasks`);
        sampleTasks[column].forEach(taskText => {
            const task = document.createElement('div');
            task.className = 'task';
            task.textContent = taskText;
            task.draggable = true;
            
            task.addEventListener('dragstart', handleDragStart);
            task.addEventListener('dragend', handleDragEnd);
            
            container.appendChild(task);
        });
    });
}

function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.textContent);
    e.target.style.opacity = '0.5';
}

function handleDragEnd(e) {
    e.target.style.opacity = '1';
}
