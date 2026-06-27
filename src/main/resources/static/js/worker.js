// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Tab Navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Containers
    const announcementsContainer = document.getElementById('announcementsContainer');
    const assignedWorkContainer = document.getElementById('assignedWorkContainer');
    const workHistoryTableBody = document.getElementById('workHistoryTableBody');

    // Modals
    const workDetailsModal = document.getElementById('workDetailsModal');
    const announcementDetailsModal = document.getElementById('announcementDetailsModal');
    const closeModalButtons = document.querySelectorAll('.close-modal, .cancel-modal');

    // Buttons
    const updateStatusBtn = document.getElementById('updateStatusBtn');
    const markAsReadBtn = document.getElementById('markAsReadBtn');

    // Filter buttons
    const filterButtons = document.querySelectorAll('.btn-filter');

    // Range input
    const completionPercentage = document.getElementById('completionPercentage');
    const percentageValue = document.getElementById('percentageValue');

    // Sample Data
    let announcements = [
        {
            id: '1',
            title: 'New Safety Protocols',
            content: 'Starting next week, all workers must wear safety goggles and helmets in the production area. This is a mandatory requirement to comply with new safety regulations. Please make sure you have the proper equipment before your shift. If you need new safety equipment, please contact your supervisor.',
            priority: 'High',
            date: '2025-05-08',
            from: 'John Smith, Department Manager',
            read: false
        },
        {
            id: '2',
            title: 'Monthly Team Meeting',
            content: 'Our monthly team meeting will be held on Friday at 3 PM in Conference Room B. Please prepare your progress reports and be ready to discuss any issues you\'ve encountered this month. Attendance is mandatory for all team members.',
            priority: 'Medium',
            date: '2025-05-05',
            from: 'John Smith, Department Manager',
            read: true
        },
        {
            id: '3',
            title: 'System Maintenance',
            content: 'The production tracking system will be down for maintenance this Saturday from 8 AM to 12 PM. Please plan your work accordingly and make sure to log all your activities before Friday evening. If you have any questions, contact the IT department.',
            priority: 'Low',
            date: '2025-05-03',
            from: 'IT Department',
            read: true
        },
        {
            id: '4',
            title: 'Employee of the Month',
            content: 'Congratulations to Maria Garcia for being named Employee of the Month for April! Maria has shown exceptional dedication and productivity, completing all her tasks ahead of schedule and helping her colleagues. Keep up the great work, Maria!',
            priority: 'Medium',
            date: '2025-05-01',
            from: 'HR Department',
            read: true
        }
    ];

    let assignedWork = [
        {
            id: '1',
            title: 'Machine Maintenance - Line 3',
            description: 'Perform routine maintenance on production line 3. Check all belts, motors, and lubricate moving parts. Report any issues found during the maintenance process.',
            assignedBy: 'John Smith',
            assignedDate: '2025-05-05',
            deadline: '2025-05-15',
            priority: 'High',
            status: 'In Progress',
            progress: 60,
            notes: []
        },
        {
            id: '2',
            title: 'Quality Control Check',
            description: 'Perform quality control checks on the latest batch of products. Document any defects found and report the overall quality metrics.',
            assignedBy: 'John Smith',
            assignedDate: '2025-05-08',
            deadline: '2025-05-12',
            priority: 'Medium',
            status: 'Pending',
            progress: 0,
            notes: []
        },
        {
            id: '3',
            title: 'Inventory Count',
            description: 'Conduct a physical count of raw materials in storage area B. Update the inventory system with accurate counts.',
            assignedBy: 'Sarah Johnson',
            assignedDate: '2025-05-07',
            deadline: '2025-05-10',
            priority: 'Low',
            status: 'Pending',
            progress: 0,
            notes: []
        }
    ];

    let workHistory = [
        {
            id: '4',
            title: 'Equipment Calibration',
            assignedDate: '2025-04-20',
            completedDate: '2025-04-22',
            status: 'Completed',
            progress: 100,
            notes: ['Calibrated all equipment as requested', 'All systems functioning within normal parameters']
        },
        {
            id: '5',
            title: 'Safety Training',
            assignedDate: '2025-04-15',
            completedDate: '2025-04-15',
            status: 'Completed',
            progress: 100,
            notes: ['Completed all required safety training modules', 'Passed certification test with 95%']
        },
        {
            id: '6',
            title: 'Production Line Setup',
            assignedDate: '2025-04-10',
            completedDate: '2025-04-12',
            status: 'Completed',
            progress: 100,
            notes: ['Set up production line for new product', 'Tested all components and verified functionality']
        }
    ];

    // Initialize the page
    function init() {
        renderAnnouncements();
        renderAssignedWork();
        renderWorkHistory();
        updateTaskCounts();
        setupEventListeners();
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

        // Close Modal Buttons
        closeModalButtons.forEach(button => {
            button.addEventListener('click', () => {
                const modal = button.closest('.modal');
                closeModal(modal);
            });
        });

        // Update Status Button
        updateStatusBtn.addEventListener('click', handleUpdateStatus);

        // Mark as Read Button
        markAsReadBtn.addEventListener('click', handleMarkAsRead);

        // Filter Buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                filterAssignedWork(filter);
                
                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });

        // Range Input
        completionPercentage.addEventListener('input', () => {
            percentageValue.textContent = `${completionPercentage.value}%`;
            
            // Update status based on percentage
            const newStatusSelect = document.getElementById('newStatus');
            if (completionPercentage.value == 0) {
                newStatusSelect.value = 'Pending';
            } else if (completionPercentage.value == 100) {
                newStatusSelect.value = 'Completed';
            } else {
                newStatusSelect.value = 'In Progress';
            }
        });

        // Status Select
        document.getElementById('newStatus').addEventListener('change', (e) => {
            const status = e.target.value;
            if (status === 'Pending') {
                completionPercentage.value = 0;
            } else if (status === 'Completed') {
                completionPercentage.value = 100;
            } else if (status === 'In Progress' && completionPercentage.value == 0) {
                completionPercentage.value = 50;
            }
            percentageValue.textContent = `${completionPercentage.value}%`;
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
    }

    function closeModal(modal) {
        modal.classList.remove('active');
    }

    // Update task counts
    function updateTaskCounts() {
        const pendingCount = assignedWork.filter(work => work.status === 'Pending').length;
        const inProgressCount = assignedWork.filter(work => work.status === 'In Progress').length;
        const completedCount = workHistory.length;
        
        document.getElementById('pendingTasksCount').textContent = pendingCount;
        document.getElementById('inProgressTasksCount').textContent = inProgressCount;
        document.getElementById('completedTasksCount').textContent = completedCount;
    }

    // Filter assigned work
    function filterAssignedWork(filter) {
        const cards = assignedWorkContainer.querySelectorAll('.work-card');
        
        cards.forEach(card => {
            if (filter === 'all') {
                card.style.display = '';
            } else {
                const status = card.getAttribute('data-status').toLowerCase();
                if (status === filter || (filter === 'in-progress' && status === 'in progress')) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    }

    // Open work details modal
    function openWorkDetails(workId) {
        const work = assignedWork.find(w => w.id === workId);
        if (!work) return;
        
        // Populate modal with work details
        document.getElementById('currentWorkId').value = workId;
        document.getElementById('detailTitle').textContent = work.title;
        
        const priorityElement = document.getElementById('detailPriority');
        priorityElement.textContent = work.priority;
        priorityElement.className = `detail-value priority-badge priority-${work.priority.toLowerCase()}`;
        
        document.getElementById('detailAssignedBy').textContent = work.assignedBy;
        document.getElementById('detailAssignedDate').textContent = formatDate(work.assignedDate);
        document.getElementById('detailDeadline').textContent = formatDate(work.deadline);
        
        const statusElement = document.getElementById('detailStatus');
        statusElement.textContent = work.status;
        statusElement.className = `detail-value status-badge status-${work.status.toLowerCase().replace(' ', '-')}`;
        
        document.getElementById('detailDescription').textContent = work.description;
        
        // Set initial values for update form
        document.getElementById('newStatus').value = work.status;
        document.getElementById('completionPercentage').value = work.progress;
        document.getElementById('percentageValue').textContent = `${work.progress}%`;
        document.getElementById('statusNote').value = '';
        
        // Show update container
        document.getElementById('updateStatusContainer').style.display = 'block';
        document.getElementById('updateButtonContainer').style.display = 'flex';
        document.getElementById('viewOnlyButtonContainer').style.display = 'none';
        
        // Open the modal
        openModal(workDetailsModal);
    }

    // Open announcement details modal
    function openAnnouncementDetails(announcementId) {
        const announcement = announcements.find(a => a.id === announcementId);
        if (!announcement) return;
        
        // Populate modal with announcement details
        document.getElementById('announcementModalTitle').textContent = announcement.title;
        document.getElementById('announcementModalDate').textContent = `Posted on ${formatDate(announcement.date)}`;
        
        const priorityElement = document.getElementById('announcementModalPriority');
        priorityElement.textContent = announcement.priority;
        priorityElement.className = `priority-badge priority-${announcement.priority.toLowerCase()}`;
        
        document.getElementById('announcementModalContent').textContent = announcement.content;
        document.getElementById('announcementModalFrom').textContent = announcement.from;
        
        // Show/hide mark as read button
        markAsReadBtn.style.display = announcement.read ? 'none' : 'block';
        markAsReadBtn.setAttribute('data-id', announcementId);
        
        // Open the modal
        openModal(announcementDetailsModal);
    }

    // Handle update status
    function handleUpdateStatus() {
        const workId = document.getElementById('currentWorkId').value;
        const newStatus = document.getElementById('newStatus').value;
        const progress = parseInt(document.getElementById('completionPercentage').value);
        const statusNote = document.getElementById('statusNote').value;
        
        const work = assignedWork.find(w => w.id === workId);
        if (work) {
            work.status = newStatus;
            work.progress = progress;
            
            if (statusNote) {
                const now = new Date();
                const formattedDate = now.toISOString().split('T')[0];
                work.notes.push(`${formattedDate}: ${statusNote}`);
            }
            
            // If completed, move to work history
            if (newStatus === 'Completed') {
                const completedWork = {
                    ...work,
                    completedDate: new Date().toISOString().split('T')[0]
                };
                workHistory.unshift(completedWork);
                assignedWork = assignedWork.filter(w => w.id !== workId);
            }
            
            renderAssignedWork();
            renderWorkHistory();
            updateTaskCounts();
            closeModal(workDetailsModal);
            
            // Show success message
            alert(`Task status updated to ${newStatus}.`);
        }
    }

    // Handle mark as read
    function handleMarkAsRead() {
        const announcementId = markAsReadBtn.getAttribute('data-id');
        const announcement = announcements.find(a => a.id === announcementId);
        
        if (announcement) {
            announcement.read = true;
            renderAnnouncements();
            closeModal(announcementDetailsModal);
        }
    }

    // Render announcements
    function renderAnnouncements() {
        announcementsContainer.innerHTML = '';
        
        announcements.forEach(announcement => {
            const card = document.createElement('div');
            card.className = `announcement-card ${announcement.read ? '' : 'unread'}`;
            card.innerHTML = `
                <div class="announcement-header">
                    <h3 class="announcement-title">${announcement.title}</h3>
                    <span class="priority-badge priority-${announcement.priority.toLowerCase()}">${announcement.priority}</span>
                </div>
                <div class="announcement-body">
                    <div class="announcement-meta">
                        <span class="announcement-date">Posted on ${formatDate(announcement.date)}</span>
                        ${announcement.read ? '' : '<span class="status-badge status-pending">New</span>'}
                    </div>
                    <div class="announcement-content">
                        ${truncateText(announcement.content, 150)}
                    </div>
                </div>
                <div class="announcement-footer">
                    <span class="announcement-from">From: ${announcement.from}</span>
                    <button class="btn btn-view view-announcement-btn" data-id="${announcement.id}">View Details</button>
                </div>
            `;
            announcementsContainer.appendChild(card);
            
            // Add event listener to the View Details button
            const viewBtn = card.querySelector('.view-announcement-btn');
            viewBtn.addEventListener('click', () => {
                openAnnouncementDetails(announcement.id);
            });
        });
    }

    // Render assigned work
    function renderAssignedWork() {
        assignedWorkContainer.innerHTML = '';
        
        assignedWork.forEach(work => {
            const card = document.createElement('div');
            card.className = 'work-card';
            card.setAttribute('data-status', work.status);
            card.innerHTML = `
                <div class="work-card-content">
                    <div class="work-card-header">
                        <h3 class="work-card-title">${work.title}</h3>
                        <span class="priority-badge priority-${work.priority.toLowerCase()}">${work.priority}</span>
                    </div>
                    <div class="work-card-meta">
                        <span>Assigned by: ${work.assignedBy}</span>
                        <span class="work-card-deadline">Due: ${formatDate(work.deadline)}</span>
                    </div>
                    <p class="work-card-description">${work.description}</p>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Progress</span>
                            <span>${work.progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-value" style="width: ${work.progress}%"></div>
                        </div>
                    </div>
                    <div class="work-card-status">
                        Status: <span class="status-badge status-${work.status.toLowerCase().replace(' ', '-')}">${work.status}</span>
                    </div>
                </div>
                <div class="work-card-footer">
                    <span>${getDaysLeft(work.deadline)}</span>
                    <button class="btn btn-primary update-work-btn" data-id="${work.id}">Update Status</button>
                </div>
            `;
            assignedWorkContainer.appendChild(card);
            
            // Add event listener to the Update Status button
            const updateBtn = card.querySelector('.update-work-btn');
            updateBtn.addEventListener('click', () => {
                openWorkDetails(work.id);
            });
        });
    }

    // Render work history
    function renderWorkHistory() {
        workHistoryTableBody.innerHTML = '';
        
        workHistory.forEach(work => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${work.title}</td>
                <td>${formatDate(work.assignedDate)}</td>
                <td>${formatDate(work.completedDate)}</td>
                <td><span class="status-badge status-completed">${work.status}</span></td>
                <td><button class="btn btn-view view-history-btn" data-id="${work.id}">View Details</button></td>
            `;
            workHistoryTableBody.appendChild(row);
            
            // Add event listener to the View Details button
            const viewBtn = row.querySelector('.view-history-btn');
            viewBtn.addEventListener('click', () => {
                openWorkHistoryDetails(work.id);
            });
        });
    }

    // Open work history details
    function openWorkHistoryDetails(workId) {
        const work = workHistory.find(w => w.id === workId);
        if (!work) return;
        
        // Populate modal with work details
        document.getElementById('currentWorkId').value = workId;
        document.getElementById('detailTitle').textContent = work.title;
        
        const priorityElement = document.getElementById('detailPriority');
        priorityElement.textContent = work.priority || 'Medium';
        priorityElement.className = `detail-value priority-badge priority-${(work.priority || 'medium').toLowerCase()}`;
        
        document.getElementById('detailAssignedBy').textContent = work.assignedBy || 'Department Manager';
        document.getElementById('detailAssignedDate').textContent = formatDate(work.assignedDate);
        document.getElementById('detailDeadline').textContent = formatDate(work.completedDate);
        
        const statusElement = document.getElementById('detailStatus');
        statusElement.textContent = work.status;
        statusElement.className = `detail-value status-badge status-${work.status.toLowerCase().replace(' ', '-')}`;
        
        document.getElementById('detailDescription').textContent = work.description || 'No detailed description available.';
        
        // Hide update container for history items
        document.getElementById('updateStatusContainer').style.display = 'none';
        document.getElementById('updateButtonContainer').style.display = 'none';
        document.getElementById('viewOnlyButtonContainer').style.display = 'flex';
        
        // Open the modal
        openModal(workDetailsModal);
    }

    // Helper Functions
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
        } else if (diffDays === 1) {
            return 'Due tomorrow';
        } else {
            return `${diffDays} days left`;
        }
    }

    function truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    // Initialize the page
    init();
});