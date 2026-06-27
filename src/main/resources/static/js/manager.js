// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Tab Navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Modal Elements
    const modals = {
        announcement: document.getElementById('announcementModal'),
        worker: document.getElementById('workerModal'),
        assignment: document.getElementById('assignmentModal'),
        updateStatus: document.getElementById('updateStatusModal')
    };

    const modalTriggers = {
        announcement: document.getElementById('newAnnouncementBtn'),
        worker: document.getElementById('newWorkerBtn'),
        assignment: document.getElementById('newAssignmentBtn')
    };

    const closeModalButtons = document.querySelectorAll('.close-modal, .cancel-modal');

    // Forms
    const forms = {
        announcement: document.getElementById('announcementForm'),
        worker: document.getElementById('workerForm'),
        assignment: document.getElementById('assignmentForm'),
        updateStatus: document.getElementById('updateStatusForm')
    };

    // Containers
    const containers = {
        announcements: document.getElementById('announcementsContainer'),
        workers: document.getElementById('workersContainer'),
        assignments: document.getElementById('assignmentsContainer'),
        workStatus: document.getElementById('workStatusContainer')
    };

    // Filter buttons
    const filterButtons = document.querySelectorAll('.btn-filter');

    // Skills List for Worker Form
    const skillInput = document.getElementById('skillInput');
    const addSkillBtn = document.getElementById('addSkillBtn');
    const skillsList = document.getElementById('skillsList');
    const noSkillsMsg = document.getElementById('noSkillsMsg');
    let workerSkills = [];

    // Sample Data
    let data = {
        announcements: [
            {
                id: '1',
                title: 'New Safety Protocols',
                content: 'Starting next week, all workers must wear safety goggles and helmets in the production area. This is a mandatory requirement to comply with new safety regulations.',
                priority: 'High',
                date: '2025-05-08'
            },
            {
                id: '2',
                title: 'Monthly Team Meeting',
                content: 'Our monthly team meeting will be held on Friday at 3 PM in Conference Room B. Please prepare your progress reports.',
                priority: 'Medium',
                date: '2025-05-05'
            },
            {
                id: '3',
                title: 'System Maintenance',
                content: 'The production tracking system will be down for maintenance this Saturday from 8 AM to 12 PM. Please plan your work accordingly.',
                priority: 'Low',
                date: '2025-05-03'
            }
        ],
        workers: [
            {
                id: '1',
                name: 'Alex Johnson',
                email: 'alex.johnson@factory.com',
                position: 'Operator',
                skills: ['Machine Operation', 'Quality Control', 'Maintenance']
            },
            {
                id: '2',
                name: 'Maria Garcia',
                email: 'maria.garcia@factory.com',
                position: 'Technician',
                skills: ['Electronics', 'Troubleshooting', 'Calibration']
            },
            {
                id: '3',
                name: 'David Kim',
                email: 'david.kim@factory.com',
                position: 'Specialist',
                skills: ['Process Optimization', 'Data Analysis', 'Training']
            }
        ],
        assignments: [
            {
                id: '1',
                title: 'Machine Maintenance - Line 3',
                description: 'Perform routine maintenance on production line 3. Check all belts, motors, and lubricate moving parts.',
                worker: 'Alex Johnson',
                priority: 'High',
                deadline: '2025-05-15',
                status: 'In Progress',
                progress: 60
            },
            {
                id: '2',
                title: 'Quality Control Check',
                description: 'Perform quality control checks on the latest batch of products. Document any defects found.',
                worker: 'Maria Garcia',
                priority: 'Medium',
                deadline: '2025-05-12',
                status: 'Pending',
                progress: 0
            },
            {
                id: '3',
                title: 'Process Optimization',
                description: 'Analyze current production process and suggest improvements to increase efficiency.',
                worker: 'David Kim',
                priority: 'Low',
                deadline: '2025-05-20',
                status: 'In Progress',
                progress: 30
            }
        ]
    };

    // Initialize the page
    function init() {
        renderAnnouncements();
        renderWorkers();
        renderAssignments();
        renderWorkStatus();
        setupEventListeners();
        populateWorkerDropdown();
    }

    // Setup Event Listeners
    function setupEventListeners() {
        // Tab Navigation
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                switchTab(tabId);
            });
        });

        // Modal Triggers
        Object.keys(modalTriggers).forEach(key => {
            modalTriggers[key].addEventListener('click', () => {
                openModal(modals[key]);
            });
        });

        // Close Modal Buttons
        closeModalButtons.forEach(button => {
            button.addEventListener('click', () => {
                const modal = button.closest('.modal');
                closeModal(modal);
            });
        });

        // Form Submissions
        forms.announcement.addEventListener('submit', handleAnnouncementSubmit);
        forms.worker.addEventListener('submit', handleWorkerSubmit);
        forms.assignment.addEventListener('submit', handleAssignmentSubmit);
        forms.updateStatus.addEventListener('submit', handleStatusUpdateSubmit);

        // Add Skill Button
        addSkillBtn.addEventListener('click', addSkill);
        skillInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
            }
        });

        // Filter Buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                filterWorkStatus(filter);
                
                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });

        // Logout Button
        document.querySelector('.logout-btn').addEventListener('click', () => {
            alert('Logout functionality would be implemented here.');
        });
    }

    // Tab Switching
    function switchTab(tabId) {
        tabButtons.forEach(button => {
            if (button.getAttribute('data-tab') === tabId) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });

        tabContents.forEach(content => {
            if (content.id === tabId) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    }

    // Modal Functions
    function openModal(modal) {
        modal.classList.add('active');
        // Reset worker skills if opening worker modal
        if (modal === modals.worker) {
            workerSkills = [];
            updateSkillsList();
        }
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        // Reset forms
        if (modal === modals.announcement) forms.announcement.reset();
        if (modal === modals.worker) forms.worker.reset();
        if (modal === modals.assignment) forms.assignment.reset();
        if (modal === modals.updateStatus) forms.updateStatus.reset();
    }

    // Populate worker dropdown in assignment form
    function populateWorkerDropdown() {
        const workerSelect = document.getElementById('assignmentWorker');
        workerSelect.innerHTML = '<option value="" disabled selected>Select worker</option>';
        
        data.workers.forEach(worker => {
            const option = document.createElement('option');
            option.value = worker.name;
            option.textContent = worker.name;
            workerSelect.appendChild(option);
        });
    }

    // Form Handlers
    function handleAnnouncementSubmit(e) {
        e.preventDefault();
        const title = document.getElementById('announcementTitle').value;
        const content = document.getElementById('announcementContent').value;
        const priority = document.getElementById('announcementPriority').value;
        const date = new Date().toISOString().split('T')[0];

        const newAnnouncement = {
            id: Date.now().toString(),
            title,
            content,
            priority,
            date
        };

        data.announcements.unshift(newAnnouncement); // Add to beginning of array
        renderAnnouncements();
        closeModal(modals.announcement);
        forms.announcement.reset();
    }

    function handleWorkerSubmit(e) {
        e.preventDefault();
        const name = document.getElementById('workerName').value;
        const email = document.getElementById('workerEmail').value;
        const position = document.getElementById('workerPosition').value;

        const newWorker = {
            id: Date.now().toString(),
            name,
            email,
            position,
            skills: [...workerSkills]
        };

        data.workers.push(newWorker);
        renderWorkers();
        populateWorkerDropdown(); // Update the worker dropdown
        closeModal(modals.worker);
        forms.worker.reset();
        workerSkills = [];
    }

    function handleAssignmentSubmit(e) {
        e.preventDefault();
        const title = document.getElementById('assignmentTitle').value;
        const description = document.getElementById('assignmentDescription').value;
        const worker = document.getElementById('assignmentWorker').value;
        const priority = document.getElementById('assignmentPriority').value;
        const deadline = document.getElementById('assignmentDeadline').value;

        const newAssignment = {
            id: Date.now().toString(),
            title,
            description,
            worker,
            priority,
            deadline,
            status: 'Pending',
            progress: 0
        };

        data.assignments.push(newAssignment);
        renderAssignments();
        renderWorkStatus();
        closeModal(modals.assignment);
        forms.assignment.reset();
    }

    function handleStatusUpdateSubmit(e) {
        e.preventDefault();
        const workId = document.getElementById('updateWorkId').value;
        const newStatus = document.getElementById('newStatus').value;
        const statusNote = document.getElementById('statusNote').value;

        // Find the assignment and update its status
        const assignment = data.assignments.find(a => a.id === workId);
        if (assignment) {
            assignment.status = newStatus;
            
            // Update progress based on status
            if (newStatus === 'Completed') {
                assignment.progress = 100;
            } else if (newStatus === 'In Progress' && assignment.progress === 0) {
                assignment.progress = 30; // Default progress when starting
            }
            
            // In a real app, you would save the note as well
            console.log(`Status note: ${statusNote}`);
        }

        renderAssignments();
        renderWorkStatus();
        closeModal(modals.updateStatus);
    }

    // Skills List Functions
    function addSkill() {
        const skill = skillInput.value.trim();
        if (skill && !workerSkills.includes(skill)) {
            workerSkills.push(skill);
            skillInput.value = '';
            updateSkillsList();
        }
    }

    function removeSkill(skill) {
        workerSkills = workerSkills.filter(s => s !== skill);
        updateSkillsList();
    }

    function updateSkillsList() {
        skillsList.innerHTML = '';
        if (workerSkills.length > 0) {
            noSkillsMsg.style.display = 'none';
            workerSkills.forEach(skill => {
                const badge = document.createElement('div');
                badge.className = 'skill-badge';
                badge.innerHTML = `
                    ${skill}
                    <span class="remove-badge" data-skill="${skill}">&times;</span>
                `;
                skillsList.appendChild(badge);
            });

            // Add event listeners to remove badges
            document.querySelectorAll('.remove-badge').forEach(btn => {
                btn.addEventListener('click', () => {
                    const skill = btn.getAttribute('data-skill');
                    removeSkill(skill);
                });
            });
        } else {
            noSkillsMsg.style.display = 'block';
        }
    }

    // Filter Work Status
    function filterWorkStatus(filter) {
        const cards = document.querySelectorAll('.work-status-card');
        
        cards.forEach(card => {
            const status = card.getAttribute('data-status');
            
            if (filter === 'all' || status.toLowerCase() === filter.toLowerCase() || 
                (filter === 'in-progress' && status === 'In Progress')) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Open Update Status Modal
    function openUpdateStatusModal(workId) {
        const assignment = data.assignments.find(a => a.id === workId);
        if (assignment) {
            document.getElementById('updateWorkId').value = workId;
            document.getElementById('workTitle').textContent = assignment.title;
            document.getElementById('workAssignee').textContent = assignment.worker;
            document.getElementById('currentStatus').textContent = assignment.status;
            document.getElementById('newStatus').value = assignment.status;
            
            openModal(modals.updateStatus);
        }
    }

    // Render Functions
    function renderAnnouncements() {
        containers.announcements.innerHTML = '';
        data.announcements.forEach(announcement => {
            const card = document.createElement('div');
            card.className = `card announcement-card announcement-priority-${announcement.priority}`;
            card.innerHTML = `
                <div class="card-content">
                    <div class="card-title">
                        ${announcement.title}
                        <span class="badge badge-${getPriorityClass(announcement.priority)}">${announcement.priority}</span>
                    </div>
                    <div class="announcement-date">Posted on ${formatDate(announcement.date)}</div>
                    <p class="card-text">${announcement.content}</p>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary">Edit</button>
                    <button class="btn btn-danger">Delete</button>
                </div>
            `;
            containers.announcements.appendChild(card);
        });
    }

    function renderWorkers() {
        containers.workers.innerHTML = '';
        data.workers.forEach(worker => {
            const initials = worker.name.split(' ').map(n => n[0]).join('');
            const card = document.createElement('div');
            card.className = 'card worker-card';
            card.innerHTML = `
                <div class="card-content">
                    <div class="worker-info">
                        <div class="worker-avatar">${initials}</div>
                        <div class="worker-details">
                            <div class="worker-name">${worker.name}</div>
                            <div class="worker-email">${worker.email}</div>
                            <div class="worker-position">${worker.position}</div>
                        </div>
                    </div>
                    
                    <div class="skills-container">
                        <div class="skills-title">Skills:</div>
                        <div class="skills-list">
                            ${worker.skills.map(skill => `
                                <span class="skill-badge">${skill}</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary">Edit</button>
                    <button class="btn btn-secondary">Assign Work</button>
                </div>
            `;
            containers.workers.appendChild(card);

            // Add event listener to "Assign Work" button
            const assignWorkBtn = card.querySelector('.card-footer button:nth-child(2)');
            assignWorkBtn.addEventListener('click', () => {
                document.getElementById('assignmentWorker').value = worker.name;
                openModal(modals.assignment);
            });
        });
    }

    function renderAssignments() {
        containers.assignments.innerHTML = '';
        data.assignments.forEach(assignment => {
            const card = document.createElement('div');
            card.className = `card assignment-card assignment-priority-${assignment.priority}`;
            card.innerHTML = `
                <div class="card-content">
                    <div class="card-title">
                        ${assignment.title}
                        <span class="badge badge-${getPriorityClass(assignment.priority)}">${assignment.priority}</span>
                    </div>
                    <div class="assignment-meta">
                        <span class="assignment-assignee">Assigned to: ${assignment.worker}</span>
                        <span class="assignment-deadline">Due: ${formatDate(assignment.deadline)}</span>
                    </div>
                    <p class="card-text">${assignment.description}</p>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Progress</span>
                            <span>${assignment.progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-value" style="width: ${assignment.progress}%"></div>
                        </div>
                    </div>
                    <div class="assignment-status">
                        Status: <span class="badge badge-${getStatusClass(assignment.status)}">${assignment.status}</span>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary update-status-btn" data-id="${assignment.id}">Update Status</button>
                    <button class="btn btn-secondary">Edit</button>
                </div>
            `;
            containers.assignments.appendChild(card);

            // Add event listener to "Update Status" button
            const updateStatusBtn = card.querySelector('.update-status-btn');
            updateStatusBtn.addEventListener('click', () => {
                openUpdateStatusModal(assignment.id);
            });
        });
    }

    function renderWorkStatus() {
        containers.workStatus.innerHTML = '';
        data.assignments.forEach(assignment => {
            const card = document.createElement('div');
            card.className = `card work-status-card work-status-${assignment.status.replace(' ', '.')}`;
            card.setAttribute('data-status', assignment.status);
            card.innerHTML = `
                <div class="card-content">
                    <div class="card-title">
                        ${assignment.title}
                        <span class="badge badge-${getStatusClass(assignment.status)}">${assignment.status}</span>
                    </div>
                    <div class="assignment-meta">
                        <span class="assignment-assignee">Worker: ${assignment.worker}</span>
                        <span class="assignment-deadline">Due: ${formatDate(assignment.deadline)}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Completion</span>
                            <span>${assignment.progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-value" style="width: ${assignment.progress}%"></div>
                        </div>
                    </div>
                    <div class="card-info">
                        <div class="card-info-row">
                            <span class="card-info-label">Priority:</span>
                            <span>${assignment.priority}</span>
                        </div>
                        <div class="card-info-row">
                            <span class="card-info-label">Days Left:</span>
                            <span>${getDaysLeft(assignment.deadline)}</span>
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary update-status-btn" data-id="${assignment.id}">Update Status</button>
                    <button class="btn btn-secondary">View Details</button>
                </div>
            `;
            containers.workStatus.appendChild(card);

            // Add event listener to "Update Status" button
            const updateStatusBtn = card.querySelector('.update-status-btn');
            updateStatusBtn.addEventListener('click', () => {
                openUpdateStatusModal(assignment.id);
            });
        });
    }

    // Helper Functions
    function getPriorityClass(priority) {
        switch (priority) {
            case 'Low':
                return 'info';
            case 'Medium':
                return 'success';
            case 'High':
                return 'warning';
            case 'Critical':
            case 'Urgent':
                return 'danger';
            default:
                return 'default';
        }
    }

    function getStatusClass(status) {
        switch (status) {
            case 'Completed':
                return 'success';
            case 'In Progress':
                return 'info';
            case 'Pending':
                return 'default';
            case 'Delayed':
                return 'warning';
            case 'Cancelled':
                return 'danger';
            default:
                return 'default';
        }
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }

    function getDaysLeft(deadline) {
        const today = new Date();
        const dueDate = new Date(deadline);
        const diffTime = dueDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 0) {
            return 'Overdue';
        } else if (diffDays === 0) {
            return 'Due today';
        } else {
            return `${diffDays} days`;
        }
    }

    // Initialize the page
    init();
});