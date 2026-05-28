/* ==========================================================================
   Vidya Vrikshya App Logic
   Author: Expert Frontend Web Developer
   Features: Dynamic Progress Tracking, Kanban Boards, Lite Mode, Toast Alerts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Dashboard Features
    initRoadmapChecklist();
    initTaskManager();
    initBandwidthMode();
    initTutorDashboard();
});

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Icon selection based on toast type
    let icon = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="var(--primary)" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V11H13V17ZM13 9H11V7H13V9Z"/>
        </svg>
    `;

    toast.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Slide out and remove toast after duration
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse forwards';
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3500);
}

/* ==========================================================================
   Modules Checklist & Course Progress Interaction
   ========================================================================== */
const ROADMAP_MODULES = [
    { id: 'm1', name: 'Setup HTML boilerplate & semantic headers', duration: '10 mins', completed: true },
    { id: 'm2', name: 'Implement responsive Flexbox navigation', duration: '15 mins', completed: true },
    { id: 'm3', name: 'Build grid layouts for mobile/desktop sizes', duration: '20 mins', completed: false },
    { id: 'm4', name: 'Create dynamic Javascript DOM triggers', duration: '25 mins', completed: false },
    { id: 'm5', name: 'Audit web bundle performance metrics', duration: '12 mins', completed: false }
];

function initRoadmapChecklist() {
    const container = document.getElementById('checklist-container');
    if (!container) return;

    renderRoadmap(container);
    updateProgressBar();
}

function renderRoadmap(container) {
    container.innerHTML = '';
    
    ROADMAP_MODULES.forEach((mod) => {
        const item = document.createElement('div');
        item.className = `checklist-item ${mod.completed ? 'completed' : ''}`;
        item.setAttribute('data-id', mod.id);
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'checkbox');
        item.setAttribute('aria-checked', mod.completed);

        item.innerHTML = `
            <div class="checklist-checkbox-wrapper">
                <div class="checklist-checkbox">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
            </div>
            <div class="checklist-content">
                <div class="checklist-name">${mod.name}</div>
                <div class="checklist-meta">${mod.duration} &bull; Core Coursework</div>
            </div>
        `;

        // Toggle state on click
        item.addEventListener('click', () => toggleModule(mod.id, item));
        
        // Accessibility - toggle state on enter key
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleModule(mod.id, item);
            }
        });

        container.appendChild(item);
    });
}

function toggleModule(id, element) {
    const mod = ROADMAP_MODULES.find(m => m.id === id);
    if (!mod) return;

    mod.completed = !mod.completed;
    element.classList.toggle('completed', mod.completed);
    element.setAttribute('aria-checked', mod.completed);

    updateProgressBar();
}

function updateProgressBar() {
    const total = ROADMAP_MODULES.length;
    const completedCount = ROADMAP_MODULES.filter(m => m.completed).length;
    const percent = Math.round((completedCount / total) * 100);

    const bar = document.getElementById('course-bar');
    const label = document.getElementById('course-pct');

    if (bar && label) {
        bar.style.width = `${percent}%`;
        label.innerText = `${percent}%`;
    }

    // Interactive Reward: Unlock second passport at 100% completion!
    const lockingCard = document.getElementById('passport-responsive-design');
    if (lockingCard) {
        if (percent === 100) {
            unlockSecondaryPassport(lockingCard);
        } else {
            lockSecondaryPassport(lockingCard);
        }
    }
}

function unlockSecondaryPassport(card) {
    if (card.style.opacity === '1') return; // already unlocked
    
    card.style.opacity = '1';
    card.style.borderStyle = 'solid';
    card.style.borderColor = 'var(--primary)';
    card.style.boxShadow = 'var(--shadow-glow)';

    const statusBadge = card.querySelector('.passport-status');
    statusBadge.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
    statusBadge.style.color = 'var(--primary-light)';
    statusBadge.innerHTML = `
        <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; margin-right: 3px;">
            <path d="M9 16.2L4.8 12L3.4 13.4L9 19L21 7L19.6 5.6L9 16.2Z"/>
        </svg>
        Verified &bull; Cryptographically Signed
    `;

    const projectsText = card.querySelector('.passport-projects');
    projectsText.style.color = 'var(--text-secondary)';
    projectsText.innerText = '2 / 2 Requirements Met';

    const shareBtn = card.querySelector('.passport-share-btn');
    shareBtn.removeAttribute('disabled');
    shareBtn.style.cursor = 'pointer';
    shareBtn.style.opacity = '1';
    shareBtn.innerText = 'Share Link';
    shareBtn.setAttribute('onclick', "copyPassportLink('Responsive Design Foundations Passport')");

    showToast('Congratulations! Responsive Design Skill Passport unlocked!', 'success');
}

function lockSecondaryPassport(card) {
    card.style.opacity = '0.6';
    card.style.borderStyle = 'dashed';
    card.style.borderColor = 'var(--border-color)';
    card.style.boxShadow = 'none';

    const statusBadge = card.querySelector('.passport-status');
    statusBadge.style.backgroundColor = 'var(--bg-surface-accent)';
    statusBadge.style.color = 'var(--text-secondary)';
    statusBadge.innerHTML = 'Locked &bull; Complete course to sign';

    const projectsText = card.querySelector('.passport-projects');
    projectsText.style.color = 'var(--text-muted)';
    projectsText.innerText = '0 / 2 Tasks Met';

    const shareBtn = card.querySelector('.passport-share-btn');
    shareBtn.setAttribute('disabled', 'true');
    shareBtn.style.cursor = 'not-allowed';
    shareBtn.style.opacity = '0.5';
    shareBtn.innerText = 'Locked';
    shareBtn.removeAttribute('onclick');
}

/* ==========================================================================
   Kanban Task Manager Interactivity
   ========================================================================== */
const INITIAL_TASKS = [
    { id: 't1', title: 'Read local cache logic docs', desc: 'Read off-grid synchronization setup instructions.', status: 'todo' },
    { id: 't2', title: 'Code landing page framework', desc: 'Convert layouts into responsive mobile headers.', status: 'doing' },
    { id: 't3', title: 'Connect local storage DB', desc: 'Initialize simple persistent browser store indexes.', status: 'done' }
];

function initTaskManager() {
    renderTasks();
    setupDragAndDrop();
}

function renderTasks() {
    const colTodo = document.getElementById('tasks-todo');
    const colDoing = document.getElementById('tasks-doing');
    const colDone = document.getElementById('tasks-done');

    if (!colTodo || !colDoing || !colDone) return;

    // Reset column contents
    colTodo.innerHTML = '';
    colDoing.innerHTML = '';
    colDone.innerHTML = '';

    let counts = { todo: 0, doing: 0, done: 0 };

    INITIAL_TASKS.forEach(task => {
        counts[task.status]++;

        const card = document.createElement('div');
        card.className = 'task-card';
        card.setAttribute('draggable', 'true');
        card.setAttribute('id', task.id);

        // Visual controls (arrows) to shift columns easily (highly mobile-friendly)
        let controlsHTML = '';
        if (task.status === 'todo') {
            controlsHTML = `<button class="task-card-control-btn" onclick="moveTask('${task.id}', 'doing')" title="Move to In-Progress">Start Work &rarr;</button>`;
        } else if (task.status === 'doing') {
            controlsHTML = `
                <button class="task-card-control-btn" onclick="moveTask('${task.id}', 'todo')" title="Move back to Upcoming">&larr; Back</button>
                <button class="task-card-control-btn" onclick="moveTask('${task.id}', 'done')" title="Move to Completed">Finish &rarr;</button>
            `;
        } else if (task.status === 'done') {
            controlsHTML = `<button class="task-card-control-btn" onclick="moveTask('${task.id}', 'doing')" title="Move back to In-Progress">&larr; Reopen</button>`;
        }

        card.innerHTML = `
            <div class="task-card-title">${task.title}</div>
            <div class="task-card-desc">${task.desc}</div>
            <div class="task-card-controls">
                ${controlsHTML}
            </div>
        `;

        // Bind HTML5 drag events
        card.addEventListener('dragstart', handleDragStart);

        // Append to correct target container
        if (task.status === 'todo') colTodo.appendChild(card);
        if (task.status === 'doing') colDoing.appendChild(card);
        if (task.status === 'done') colDone.appendChild(card);
    });

    // Update column counters
    document.getElementById('counter-todo').innerText = counts.todo;
    document.getElementById('counter-doing').innerText = counts.doing;
    document.getElementById('counter-done').innerText = counts.done;
}

// Drag & Drop event handlers
let draggedCardId = null;

function handleDragStart(e) {
    draggedCardId = this.id;
    e.dataTransfer.setData('text/plain', this.id);
    e.dataTransfer.effectAllowed = 'move';
}

function setupDragAndDrop() {
    const columns = document.querySelectorAll('.task-column');
    columns.forEach(col => {
        col.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });

        col.addEventListener('drop', (e) => {
            e.preventDefault();
            const taskId = e.dataTransfer.getData('text/plain') || draggedCardId;
            if (!taskId) return;

            let targetStatus = '';
            if (col.id === 'col-todo') targetStatus = 'todo';
            if (col.id === 'col-doing') targetStatus = 'doing';
            if (col.id === 'col-done') targetStatus = 'done';

            if (targetStatus) {
                moveTask(taskId, targetStatus);
            }
            draggedCardId = null;
        });
    });
}

// Global scope window access function for moving tasks
window.moveTask = function(taskId, nextStatus) {
    const task = INITIAL_TASKS.find(t => t.id === taskId);
    if (!task) return;

    const prevStatus = task.status;
    if (prevStatus === nextStatus) return;

    task.status = nextStatus;
    renderTasks();

    // Spawn subtle audio feedback or visual toast
    let friendlyStatus = 'Upcoming';
    if (nextStatus === 'doing') friendlyStatus = 'In-Progress';
    if (nextStatus === 'done') friendlyStatus = 'Completed';

    showToast(`Task shifted to "${friendlyStatus}"`);
};

/* ==========================================================================
   Lite Mode / Bandwidth Switch Logic
   ========================================================================== */
function initBandwidthMode() {
    const toggle = document.getElementById('bandwidth-toggle');
    if (!toggle) return;

    // Check Cache or LocalStorage setting
    const cacheSetting = localStorage.getItem('vidya-lite-mode');
    if (cacheSetting === 'true') {
        toggle.checked = true;
        document.body.classList.add('low-bandwidth-mode');
    }

    toggle.addEventListener('change', () => {
        const isLite = toggle.checked;
        if (isLite) {
            document.body.classList.add('low-bandwidth-mode');
            localStorage.setItem('vidya-lite-mode', 'true');
            showToast('Lite Mode Enabled: Suppressed glow shadows & graphic elements to save 85% data.', 'success');
        } else {
            document.body.classList.remove('low-bandwidth-mode');
            localStorage.setItem('vidya-lite-mode', 'false');
            showToast('Standard Mode Enabled: Glowing UI styling loaded.', 'info');
        }
    });
}

/* ==========================================================================
   Skill Passport Shared Link Utilities & CTAs
   ========================================================================== */
window.copyPassportLink = function(passportName) {
    // Generate a mock hash for the cryptographic passport verification
    const randomHex = Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const mockVerificationUrl = `https://vidyavrikshya.edu/verify/passport/0x${randomHex}`;

    navigator.clipboard.writeText(mockVerificationUrl).then(() => {
        showToast(`Verification Link Copied for ${passportName}!`, 'success');
    }).catch(err => {
        console.error('Could not copy text: ', err);
        // Fallback for browsers that block clipboard write
        showToast('Link generated: copy from console developer log.', 'info');
        console.log(`[Verification Node Signature Link]: ${mockVerificationUrl}`);
    });
};

window.triggerPricingAction = function(productName) {
    showToast(`Redirecting to registration portal for: ${productName}`, 'info');
};

/* ==========================================================================
   Tutor Dashboard Workspace Logic
   ========================================================================== */
const TUTOR_VERIFICATIONS = [
    { id: 'v1', student: 'Rahul Sharma', course: 'Web Development Basics', progress: '100%', signed: false },
    { id: 'v2', student: 'Priya Patel', course: 'Responsive Design Expert', progress: '100%', signed: false }
];

function initTutorDashboard() {
    renderTutorVerifications();
}

function renderTutorVerifications() {
    const container = document.getElementById('tutor-verifications-container');
    if (!container) return;

    container.innerHTML = '';
    TUTOR_VERIFICATIONS.forEach(req => {
        const item = document.createElement('div');
        item.className = 'checklist-item';
        item.style.cursor = 'default';
        
        let statusAction = '';
        if (req.signed) {
            statusAction = `
                <span class="tutor-signed-badge">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle; margin-right: 3px;">
                        <path d="M9 16.2L4.8 12L3.4 13.4L9 19L21 7L19.6 5.6L9 16.2Z"/>
                    </svg>
                    Signed &amp; Synced
                </span>
            `;
        } else {
            statusAction = `
                <button class="tutor-sign-btn" onclick="signTutorPassport('${req.id}')">Sign Off &amp; Issue</button>
            `;
        }

        item.innerHTML = `
            <div class="checklist-content">
                <div class="checklist-name" style="text-decoration: none !important; color: var(--text-primary); font-weight: 600;">${req.student}</div>
                <div class="checklist-meta">${req.course} &bull; Progress: ${req.progress}</div>
            </div>
            <div style="flex-shrink: 0;">
                ${statusAction}
            </div>
        `;
        container.appendChild(item);
    });
}

window.signTutorPassport = function(id) {
    const req = TUTOR_VERIFICATIONS.find(r => r.id === id);
    if (!req) return;

    req.signed = true;
    renderTutorVerifications();
    showToast(`Cryptographic signature signed for ${req.student}'s passport!`, 'success');
};

/* ==========================================================================
   Role Switcher & Interactive Core Switches
   ========================================================================== */
window.switchDashboardRole = function(role) {
    const studentView = document.getElementById('dashboard-student-view');
    const tutorView = document.getElementById('dashboard-tutor-view');
    const btnStudent = document.getElementById('role-btn-student');
    const btnTutor = document.getElementById('role-btn-tutor');
    const titleText = document.getElementById('chrome-dashboard-title');

    if (!studentView || !tutorView || !btnStudent || !btnTutor || !titleText) return;

    if (role === 'student') {
        studentView.style.display = 'grid';
        tutorView.style.display = 'none';
        btnStudent.classList.add('active');
        btnTutor.classList.remove('active');
        titleText.innerText = 'Student Hub';
        showToast('Switched to Student Dashboard View');
    } else if (role === 'tutor') {
        studentView.style.display = 'none';
        tutorView.style.display = 'grid';
        btnStudent.classList.remove('active');
        btnTutor.classList.add('active');
        titleText.innerText = 'Tutor Workspace';
        renderTutorVerifications();
        showToast('Switched to Tutor Workspace View');
    }
};

window.publishNewLesson = function() {
    const input = document.getElementById('new-lesson-input');
    if (!input) return;

    const lessonName = input.value.trim();
    if (!lessonName) {
        showToast('Please type a lesson title before publishing.', 'info');
        return;
    }

    // Add to roadmap modules
    ROADMAP_MODULES.push({
        id: 'm' + (ROADMAP_MODULES.length + 1),
        name: lessonName,
        duration: '15 mins',
        completed: false
    });

    // Clear form input
    input.value = '';

    // Re-render student checklist
    const container = document.getElementById('checklist-container');
    if (container) {
        renderRoadmap(container);
        updateProgressBar();
    }

    showToast(`Published: "${lessonName}" has synced with Student nodes.`, 'success');
};
