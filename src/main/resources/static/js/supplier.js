// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Table and containers
    const requestsTableBody = document.getElementById('requestsTableBody');
    
    // Modal elements
    const requestDetailsModal = document.getElementById('requestDetailsModal');
    const closeModalButtons = document.querySelectorAll('.close-modal, .cancel-modal');
    
    // Response buttons
    const acceptRequestBtn = document.getElementById('acceptRequestBtn');
    const denyRequestBtn = document.getElementById('denyRequestBtn');
    const markDeliveredBtn = document.getElementById('markDeliveredBtn');
    
    // Response containers
    const responseButtonsContainer = document.getElementById('responseButtonsContainer');
    const deliveryButtonContainer = document.getElementById('deliveryButtonContainer');
    const closedRequestContainer = document.getElementById('closedRequestContainer');
    const responseFormContainer = document.getElementById('responseFormContainer');
    const responseReasonContainer = document.getElementById('responseReasonContainer');
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.btn-filter');

    // Sample Data
    let materialRequests = [
        {
            id: 'REQ-2025-001',
            material: 'Steel',
            quantity: '2000 kg',
            department: 'Production',
            requestedBy: 'John Smith',
            requestDate: '2025-05-01',
            requiredBy: '2025-05-15',
            status: 'Pending',
            notes: 'We need this material for the new production line that will be operational next week.',
            responseReason: ''
        },
        {
            id: 'REQ-2025-002',
            material: 'Aluminum',
            quantity: '500 kg',
            department: 'Research & Development',
            requestedBy: 'Sarah Johnson',
            requestDate: '2025-05-02',
            requiredBy: '2025-05-20',
            status: 'Pending',
            notes: 'This is for a prototype we are developing. Please ensure high-grade quality.',
            responseReason: ''
        },
        {
            id: 'REQ-2025-003',
            material: 'Copper Wire',
            quantity: '300 m',
            department: 'Maintenance',
            requestedBy: 'Michael Chen',
            requestDate: '2025-05-03',
            requiredBy: '2025-05-10',
            status: 'Pending',
            notes: 'Urgent requirement for repairing the electrical systems in Building B.',
            responseReason: ''
        },
        {
            id: 'REQ-2025-004',
            material: 'Plastic Pellets',
            quantity: '1000 kg',
            department: 'Production',
            requestedBy: 'Emily Davis',
            requestDate: '2025-04-25',
            requiredBy: '2025-05-05',
            status: 'Accepted',
            notes: 'Standard order for monthly production needs.',
            responseReason: 'Material available in stock. Will be delivered on schedule.'
        },
        {
            id: 'REQ-2025-005',
            material: 'Glass Sheets',
            quantity: '50 units',
            department: 'Quality Control',
            requestedBy: 'Robert Wilson',
            requestDate: '2025-04-20',
            requiredBy: '2025-04-30',
            status: 'Delivered',
            notes: 'Need these for the new testing equipment.',
            responseReason: 'Delivered on time as requested.'
        },
        {
            id: 'REQ-2025-006',
            material: 'Titanium Alloy',
            quantity: '100 kg',
            department: 'Research & Development',
            requestedBy: 'Lisa Wong',
            requestDate: '2025-04-15',
            requiredBy: '2025-04-25',
            status: 'Denied',
            notes: 'Special material for experimental project.',
            responseReason: 'Currently out of stock. Estimated restock in 3 weeks.'
        }
    ];

    // Initialize the page
    function init() {
        renderRequestsTable();
        updateSummaryCounters();
        setupEventListeners();
    }

    // Setup Event Listeners
    function setupEventListeners() {
        // Close Modal Buttons
        closeModalButtons.forEach(button => {
            button.addEventListener('click', () => {
                closeModal(requestDetailsModal);
            });
        });

        // Response Buttons
        acceptRequestBtn.addEventListener('click', handleAcceptRequest);
        denyRequestBtn.addEventListener('click', handleDenyRequest);
        markDeliveredBtn.addEventListener('click', handleMarkDelivered);

        // Filter Buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                filterRequests(filter);
                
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

    // Render the requests table
    function renderRequestsTable() {
        requestsTableBody.innerHTML = '';
        
        materialRequests.forEach(request => {
            const row = document.createElement('tr');
            row.className = request.status.toLowerCase();
            row.innerHTML = `
                <td>${request.id}</td>
                <td>${request.material}</td>
                <td>${request.quantity}</td>
                <td>${request.department}</td>
                <td>${formatDate(request.requestDate)}</td>
                <td><span class="status-badge status-${request.status.toLowerCase()}">${request.status}</span></td>
                <td class="table-actions">
                    <button class="btn btn-view view-details-btn" data-id="${request.id}">View Details</button>
                </td>
            `;
            requestsTableBody.appendChild(row);
            
            // Add event listener to the View Details button
            const viewDetailsBtn = row.querySelector('.view-details-btn');
            viewDetailsBtn.addEventListener('click', () => {
                openRequestDetails(request.id);
            });
        });
    }

    // Update summary counters
    function updateSummaryCounters() {
        const newRequests = materialRequests.filter(req => req.status === 'Pending').length;
        const acceptedRequests = materialRequests.filter(req => req.status === 'Accepted').length;
        const deniedRequests = materialRequests.filter(req => req.status === 'Denied').length;
        const deliveredRequests = materialRequests.filter(req => req.status === 'Delivered').length;
        
        document.getElementById('newRequestsCount').textContent = newRequests;
        document.getElementById('acceptedCount').textContent = acceptedRequests;
        document.getElementById('deniedCount').textContent = deniedRequests;
        document.getElementById('deliveredCount').textContent = deliveredRequests;
    }

    // Filter requests by status
    function filterRequests(filter) {
        const rows = requestsTableBody.querySelectorAll('tr');
        
        rows.forEach(row => {
            if (filter === 'all') {
                row.style.display = '';
            } else {
                const status = row.className;
                if (status === filter) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            }
        });
    }

    // Open request details modal
    function openRequestDetails(requestId) {
        const request = materialRequests.find(req => req.id === requestId);
        if (!request) return;
        
        // Populate modal with request details
        document.getElementById('currentRequestId').value = requestId;
        document.getElementById('detailRequestId').textContent = request.id;
        document.getElementById('detailMaterial').textContent = request.material;
        document.getElementById('detailQuantity').textContent = request.quantity;
        document.getElementById('detailDepartment').textContent = request.department;
        document.getElementById('detailRequestedBy').textContent = request.requestedBy;
        document.getElementById('detailRequestDate').textContent = formatDate(request.requestDate);
        document.getElementById('detailRequiredBy').textContent = formatDate(request.requiredBy);
        
        const statusElement = document.getElementById('detailStatus');
        statusElement.textContent = request.status;
        statusElement.className = `detail-value status-badge status-${request.status.toLowerCase()}`;
        
        document.getElementById('detailNotes').textContent = request.notes || 'No additional notes provided.';
        
        // Show/hide response reason
        if (request.responseReason && request.status !== 'Pending') {
            document.getElementById('responseReasonContainer').style.display = 'flex';
            document.getElementById('detailResponseReason').textContent = request.responseReason;
        } else {
            document.getElementById('responseReasonContainer').style.display = 'none';
        }
        
        // Show appropriate buttons based on status
        if (request.status === 'Pending') {
            responseButtonsContainer.style.display = 'flex';
            deliveryButtonContainer.style.display = 'none';
            closedRequestContainer.style.display = 'none';
            responseFormContainer.style.display = 'block';
        } else if (request.status === 'Accepted') {
            responseButtonsContainer.style.display = 'none';
            deliveryButtonContainer.style.display = 'flex';
            closedRequestContainer.style.display = 'none';
            responseFormContainer.style.display = 'none';
        } else {
            responseButtonsContainer.style.display = 'none';
            deliveryButtonContainer.style.display = 'none';
            closedRequestContainer.style.display = 'flex';
            responseFormContainer.style.display = 'none';
        }
        
        // Clear response reason input
        document.getElementById('responseReason').value = '';
        
        // Open the modal
        openModal(requestDetailsModal);
    }

    // Handle accept request
    function handleAcceptRequest() {
        const requestId = document.getElementById('currentRequestId').value;
        const responseReason = document.getElementById('responseReason').value;
        
        const request = materialRequests.find(req => req.id === requestId);
        if (request) {
            request.status = 'Accepted';
            request.responseReason = responseReason || 'Request accepted by supplier.';
            
            renderRequestsTable();
            updateSummaryCounters();
            closeModal(requestDetailsModal);
            
            // Show success message
            alert(`Request ${requestId} has been accepted.`);
        }
    }

    // Handle deny request
    function handleDenyRequest() {
        const requestId = document.getElementById('currentRequestId').value;
        const responseReason = document.getElementById('responseReason').value;
        
        if (!responseReason) {
            alert('Please provide a reason for denying the request.');
            return;
        }
        
        const request = materialRequests.find(req => req.id === requestId);
        if (request) {
            request.status = 'Denied';
            request.responseReason = responseReason;
            
            renderRequestsTable();
            updateSummaryCounters();
            closeModal(requestDetailsModal);
            
            // Show success message
            alert(`Request ${requestId} has been denied.`);
        }
    }

    // Handle mark as delivered
    function handleMarkDelivered() {
        const requestId = document.getElementById('currentRequestId').value;
        
        const request = materialRequests.find(req => req.id === requestId);
        if (request) {
            request.status = 'Delivered';
            if (!request.responseReason) {
                request.responseReason = 'Materials delivered by supplier.';
            }
            
            renderRequestsTable();
            updateSummaryCounters();
            closeModal(requestDetailsModal);
            
            // Show success message
            alert(`Request ${requestId} has been marked as delivered.`);
        }
    }

    // Modal Functions
    function openModal(modal) {
        modal.classList.add('active');
    }

    function closeModal(modal) {
        modal.classList.remove('active');
    }

    // Helper Functions
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }

    // Initialize the page
    init();
});