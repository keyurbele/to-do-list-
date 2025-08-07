const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const prioritySelect = document.getElementById('priority-select');
const list = document.getElementById('todo-list');
const alertBox = document.getElementById('alert');
const clearCompletedBtn = document.getElementById('clear-completed');

form.addEventListener('submit', e => {
  e.preventDefault();
  const taskText = input.value.trim();
  const priority = prioritySelect.value;

  if (!taskText) {
    showAlert('Please enter a task.');
    return;
  }

  addTask(taskText, priority);
  input.value = '';
  prioritySelect.value = 'normal';
  showAlert('Task added successfully!', 'success');
});

function addTask(text, priority) {
  const li = document.createElement('li');
  li.classList.add('task-item');
  li.setAttribute('tabindex', '0');

  // Task text span
  const taskSpan = document.createElement('span');
  taskSpan.classList.add('task-text');
  taskSpan.textContent = text;

  // Priority badge
  const badge = document.createElement('span');
  badge.classList.add('priority-badge');
  badge.textContent = priority.charAt(0).toUpperCase() + priority.slice(1);

  badge.classList.add(`priority-${priority}`);

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.classList.add('delete-btn');
  delBtn.setAttribute('aria-label', `Delete task: ${text}`);
  delBtn.textContent = '✕';

  delBtn.addEventListener('click', e => {
    e.stopPropagation();
    li.remove();
    showAlert('Task deleted.');
  });

  // Toggle completed on click or keyboard enter/space
  li.addEventListener('click', () => toggleComplete(li));
  li.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleComplete(li);
    }
  });

  li.appendChild(taskSpan);
  li.appendChild(badge);
  li.appendChild(delBtn);
  list.appendChild(li);
}

function toggleComplete(taskElement) {
  taskElement.classList.toggle('completed');
  showAlert(
    taskElement.classList.contains('completed')
      ? 'Task marked as completed.'
      : 'Task marked as not completed.'
  );
}

clearCompletedBtn.addEventListener('click', () => {
  const completedTasks = document.querySelectorAll('#todo-list li.completed');
  if (completedTasks.length === 0) {
    showAlert('No completed tasks to clear.');
    return;
  }
  completedTasks.forEach(task => task.remove());
  showAlert('Cleared all completed tasks.');
});

let alertTimeout;
function showAlert(message, type = 'error') {
  clearTimeout(alertTimeout);
  alertBox.textContent = message;
  alertBox.classList.remove('visually-hidden');
  alertBox.style.color = type === 'success' ? '#16a34a' : '#dc2626';

  alertTimeout = setTimeout(() => {
    alertBox.classList.add('visually-hidden');
    alertBox.textContent = '';
  }, 3000);
}
