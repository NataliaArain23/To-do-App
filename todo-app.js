 // Storage
        let tasks = [
            { id: 1, text: 'Learn JavaScript', completed: false },
            { id: 2, text: 'Build a project', completed: true },
            { id: 3, text: 'Deploy to production', completed: false }
        ];
        let currentFilter = 'all';

        // DOM Elements
        const taskInput = document.getElementById('taskInput');
        const addBtn = document.getElementById('addBtn');
        const taskList = document.getElementById('taskList');
        const filterBtns = document.querySelectorAll('.filter-btn');

        // Add Task Button Click
        addBtn.addEventListener('click', function() {
            console.log('Add button clicked');
            addTask();
        });

        // Add Task on Enter Key
        taskInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        // Add Task Function
        function addTask() {
            const text = taskInput.value.trim();
            
            if (!text) {
                alert('Please enter a task!');
                return;
            }

            const newTask = {
                id: Date.now(),
                text: text,
                completed: false
            };

            tasks.push(newTask);
            taskInput.value = '';
            taskInput.focus();
            render();
        }

        // Toggle Task Completion
        window.toggleTask = function(id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = !task.completed;
                render();
            }
        };

        // Delete Task
        window.deleteTask = function(id) {
            tasks = tasks.filter(t => t.id !== id);
            render();
        };

        // Filter Tasks
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                render();
            });
        });

        // Get Filtered Tasks
        function getFilteredTasks() {
            if (currentFilter === 'completed') {
                return tasks.filter(t => t.completed);
            } else if (currentFilter === 'active') {
                return tasks.filter(t => !t.completed);
            }
            return tasks;
        }

        // Update Stats
        function updateStats() {
            const total = tasks.length;
            const completed = tasks.filter(t => t.completed).length;
            const active = total - completed;
            const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

            document.getElementById('totalStat').textContent = total;
            document.getElementById('completedStat').textContent = completed;
            document.getElementById('activeStat').textContent = active;
            document.getElementById('progressFill').style.width = percent + '%';
        }

        // Render Tasks
        function render() {
            const filtered = getFilteredTasks();
            updateStats();

            taskList.innerHTML = '';

            if (filtered.length === 0) {
                taskList.innerHTML = '<div class="empty-message">No tasks to show! Add one to get started. ✨</div>';
                return;
            }

            filtered.forEach(task => {
                const taskDiv = document.createElement('div');
                taskDiv.className = 'task-item' + (task.completed ? ' completed' : '');

                taskDiv.innerHTML = `
                    <input 
                        type="checkbox" 
                        class="checkbox" 
                        ${task.completed ? 'checked' : ''}
                        onchange="toggleTask(${task.id})"
                    />
                    <span class="task-text">${task.text}</span>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
                `;

                taskList.appendChild(taskDiv);
            });
        }

        // Initial Render
        render();