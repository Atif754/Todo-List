// script.js
const STORAGE_KEY = 'clean_todo_v1';
const newTaskInput = document.getElementById('newTask');
const addBtn = document.getElementById('addBtn');
const listEl = document.getElementById('list');
const countEl = document.getElementById('count');
const filters = document.querySelectorAll('.filter');
const clearCompletedBtn = document.getElementById('clearCompleted');
const todayBtn = document.getElementById('todayBtn');
let tasks = loadTasks();
let filter = 'all';
render();
addBtn.addEventListener('click', onAdd);
newTaskInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') onAdd(); });
clearCompletedBtn.addEventListener('click', clearCompleted);
todayBtn.addEventListener('click', () => { newTaskInput.value = 'Sample task'; onAdd(); });
filters.forEach(btn => btn.addEventListener('click', () => { filters.forEach(b => b.classList.remove('active')); btn.classList.add('active'); filter = btn.dataset.filter; render(); }));
function onAdd(){ const text = newTaskInput.value.trim(); if (!text) return; const t = { id: id(), text, done:false, created: Date.now() }; tasks.unshift(t); saveTasks(); newTaskInput.value = ''; render(); }
function render(){ const visible = tasks.filter(t => { if (filter === 'active') return !t.done; if (filter === 'completed') return t.done; return true; }); listEl.innerHTML = visible.length ? '' : '<div class="empty">No tasks</div>'; visible.forEach(task => listEl.appendChild(renderTask(task))); updateCount(); saveTasks(); }
function renderTask(task){ const row = document.createElement('div'); row.className = 'task'; row.dataset.id = task.id; const check = document.createElement('input'); check.type = 'checkbox'; check.checked = task.done; check.addEventListener('change', () => toggleDone(task.id)); const content = document.createElement('div'); content.className = 'content'; const title = document.createElement('div'); title.className = 'title'; title.textContent = task.text; if (task.done) title.style.textDecoration = 'line-through'; content.appendChild(title); const actions = document.createElement('div'); actions.className = 'actions'; const delBtn = document.createElement('button'); delBtn.className = 'icon-btn'; delBtn.textContent = '🗑'; delBtn.addEventListener('click', () => removeTask(task.id)); actions.appendChild(delBtn); row.appendChild(check); row.appendChild(content); row.appendChild(actions); return row; }
function toggleDone(id){ const t = tasks.find(x => x.id === id); if (!t) return; t.done = !t.done; saveTasks(); render(); }
function removeTask(id){ tasks = tasks.filter(t => t.id !== id); saveTasks(); render(); }
function clearCompleted(){ tasks = tasks.filter(t => !t.done); saveTasks(); render(); }
function updateCount(){ const remaining = tasks.filter(t => !t.done).length; countEl.textContent = `${remaining} item${remaining === 1 ? '' : 's'}`; }
function saveTasks(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function loadTasks(){ const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : []; }
function id(){return Math.random().toString(36).slice(2,9)}