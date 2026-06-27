// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Tab Navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Modal Elements
    const modals = {
        target: document.getElementById('targetModal'),
        manager: document.getElementById('managerModal'),
        supplier: document.getElementById('supplierModal'),
        materialRequest: document.getElementById('materialRequestModal')
    };

    const modalTriggers = {
        target: document.getElementById('newTargetBtn'),
        manager: document.getElementById('newManagerBtn'),
        supplier: document.getElementById('newSupplierBtn'),
        materialRequest: document.getElementById('newMaterialRequestBtn')
    };

    const closeModalButtons = document.querySelectorAll('.close-modal, .cancel-modal');

    // Forms
    const forms = {
        target: document.getElementById('targetForm'),
        manager: document.getElementById('managerForm'),
        supplier: document.getElementById('supplierForm'),
        materialRequest: document.getElementById('materialRequestForm')
    };

    // Containers
    const containers = {
        targets: document.getElementById('targetsContainer'),
        managers: document.getElementById('managersContainer'),
        suppliers: document.getElementById('suppliersContainer'),
        materials: document.getElementById('materialsContainer')
    };

    // Materials List for Supplier Form
    const materialInput = document.getElementById('materialInput');
    const addMaterialBtn = document.getElementById('addMaterialBtn');
    const materialsList = document.getElementById('materialsList');
    const noMaterialsMsg = document.getElementById('noMaterialsMsg');
    let supplierMaterials = [];

    // Sample Data
    let data = {
        targets: [
            {
                id: '1',
                name: 'Q2 Production',
                target: 5000,
                completed: 2100,
                progress: 42
            },
            {
                id: '2',
                name: 'Monthly Quota',
                target: 1500,
                completed: 1200,
                progress: 80
            },
            {
                id: '3',
                name: 'Special Order #1337',
                target: 500,
                completed: 100,
                progress: 20
            }
        ],
        managers: [
            {
                id: '1',
                name: 'John Smith',
                email: 'john.smith@factory.com',
                department: 'Production',
                role: 'Senior Manager'
            },
            {
                id: '2',
                name: 'Sarah Johnson',
                email: 'sarah.johnson@factory.com',
                department: 'Quality Control',
                role: 'Department Head'
            },
            {
                id: '3',
                name: 'Michael Chen',
                email: 'michael.chen@factory.com',
                department: 'Logistics',
                role: 'Team Lead'
            }
        ],
        suppliers: [
            {
                id: '1',
                name: 'Global Materials Inc.',
                contact: 'contact@globalmaterials.com',
                materials: ['Steel', 'Aluminum', 'Copper'],
                status: 'Active'
            },
            {
                id: '2',
                name: 'EcoPlastics Ltd.',
                contact: 'sales@ecoplastics.com',
                materials: ['Plastic', 'Rubber', 'Synthetic Fibers'],
                status: 'Active'
            },
            {
                id: '3',
                name: 'TechComponents Co.',
                contact: 'info@techcomponents.com',
                materials: ['Electronics', 'Circuits', 'Sensors'],
                status: 'Inactive'
            }
        ],
        materialRequests: [
            {
                id: '1',
                material: 'Steel',
                quantity: 2000,
                unit: 'kg',
                supplier: 'Global Materials Inc.',
                status: 'Delivered',
                requestDate: '2025-04-15'
            },
            {
                id: '2',
                material: 'Plastic',
                quantity: 500,
                unit: 'kg',
                supplier: 'EcoPlastics Ltd.',
                status: 'Pending',
                requestDate: '2025-05-01'
            },
            {
                id: '3',
                material: 'Electronics',
                quantity: 1000,
                unit: 'units',
                supplier: 'TechComponents Co.',
                status: 'Approved',
                requestDate: '2025-04-28'
            }
        ]
    };

    // Initialize the page
    function init() {
        renderTargets();
        renderManagers();
        renderSuppliers();
        renderMaterialRequests();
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
        forms.target.addEventListener('submit', handleTargetSubmit);
        forms.manager.addEventListener('submit', handleManagerSubmit);
        forms.supplier.addEventListener('submit', handleSupplierSubmit);
        forms.materialRequest.addEventListener('submit', handleMaterialRequestSubmit);

        // Add Material Button
        addMaterialBtn.addEventListener('click', addMaterial);
        materialInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addMaterial();
            }
        });

        // Logout Button
        /*    document.getElementById('logoutBtn').addEventListener('click', () => {
               alert('Logout functionality would be implemented here.');
           }); */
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
        // Reset supplier materials if opening supplier modal
        if (modal === modals.supplier) {
            supplierMaterials = [];
            updateMaterialsList();
        }
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        // Reset forms
        if (modal === modals.target) forms.target.reset();
        if (modal === modals.manager) forms.manager.reset();
        if (modal === modals.supplier) forms.supplier.reset();
        if (modal === modals.materialRequest) forms.materialRequest.reset();
    }

    // Form Handlers
    function handleTargetSubmit(e) {
        e.preventDefault();
        const name = document.getElementById('targetName').value;
        const target = parseInt(document.getElementById('targetUnits').value);
        const completed = parseInt(document.getElementById('completedUnits').value);
        const progress = Math.round((completed / target) * 100);

        const newTarget = {
            id: Date.now().toString(),
            name,
            target,
            completed,
            progress
        };

        data.targets.push(newTarget);
        renderTargets();
        closeModal(modals.target);
        forms.target.reset();
    }

    function handleManagerSubmit(e) {

    }

    function handleSupplierSubmit(e) {
        e.preventDefault();
        const name = document.getElementById('supplierName').value;
        const contact = document.getElementById('supplierContact').value;
        const status = document.getElementById('supplierStatus').value;

        const newSupplier = {
            id: Date.now().toString(),
            name,
            contact,
            materials: [...supplierMaterials],
            status
        };

        data.suppliers.push(newSupplier);
        renderSuppliers();
        closeModal(modals.supplier);
        forms.supplier.reset();
        supplierMaterials = [];
    }

    function handleMaterialRequestSubmit(e) {
        e.preventDefault();
        const material = document.getElementById('requestMaterial').value;
        const quantity = parseInt(document.getElementById('requestQuantity').value);
        const unit = document.getElementById('requestUnit').value;
        const supplier = document.getElementById('requestSupplier').value;

        const newRequest = {
            id: Date.now().toString(),
            material,
            quantity,
            unit,
            supplier,
            status: 'Pending',
            requestDate: new Date().toISOString().split('T')[0]
        };

        data.materialRequests.push(newRequest);
        renderMaterialRequests();
        closeModal(modals.materialRequest);
        forms.materialRequest.reset();
    }

    // Materials List Functions
    function addMaterial() {
        const material = materialInput.value.trim();
        if (material && !supplierMaterials.includes(material)) {
            supplierMaterials.push(material);
            materialInput.value = '';
            updateMaterialsList();
        }
    }

    function removeMaterial(material) {
        supplierMaterials = supplierMaterials.filter(m => m !== material);
        updateMaterialsList();
    }

    function updateMaterialsList() {
        materialsList.innerHTML = '';
        if (supplierMaterials.length > 0) {
            noMaterialsMsg.style.display = 'none';
            supplierMaterials.forEach(material => {
                const badge = document.createElement('div');
                badge.className = 'material-badge';
                badge.innerHTML = `
                    ${material}
                    <span class="remove-badge" data-material="${material}">&times;</span>
                `;
                materialsList.appendChild(badge);
            });

            // Add event listeners to remove badges
            document.querySelectorAll('.remove-badge').forEach(btn => {
                btn.addEventListener('click', () => {
                    const material = btn.getAttribute('data-material');
                    removeMaterial(material);
                });
            });
        } else {
            noMaterialsMsg.style.display = 'block';
        }
    }

    // Render Functions
    function renderTargets() {
        containers.targets.innerHTML = '';
        data.targets.forEach(target => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-content">
                    <h3 class="card-title">${target.name}</h3>
                    <p class="card-subtitle">Target: ${target.target} units</p>
                    
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Progress</span>
                            <span>${target.progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-value" style="width: ${target.progress}%"></div>
                        </div>
                        <p class="progress-text">${target.completed} of ${target.target} units completed</p>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary btn-block">View Details</button>
                </div>
            `;
            containers.targets.appendChild(card);
        });
    }

    function renderManagers() {
        containers.managers.innerHTML = '';
        data.managers.forEach(manager => {
            const initials = manager.name.split(' ').map(n => n[0]).join('');
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-content">
                    <div class="manager-info">
                        <div class="avatar">${initials}</div>
                        <div class="manager-details">
                            <h3 class="card-title">${manager.name}</h3>
                            <p class="card-subtitle">${manager.email}</p>
                        </div>
                    </div>
                    
                    <div class="card-info">
                        <div class="card-info-row">
                            <span class="card-info-label">Department:</span>
                            <span>${manager.department}</span>
                        </div>
                        <div class="card-info-row">
                            <span class="card-info-label">Role:</span>
                            <span>${manager.role}</span>
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary">Edit</button>
                    <button class="btn btn-danger">Remove</button>
                </div>
            `;
            containers.managers.appendChild(card);
        });
    }

    function renderSuppliers() {
        containers.suppliers.innerHTML = '';
        data.suppliers.forEach(supplier => {
            const statusClass = getStatusClass(supplier.status);
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-content">
                    <div class="card-header-with-badge">
                        <h3 class="card-title">${supplier.name}</h3>
                        <span class="badge ${statusClass}">${supplier.status}</span>
                    </div>
                    <p class="card-subtitle">${supplier.contact}</p>
                    
                    <div class="card-info">
                        <h4 class="card-info-label">Materials:</h4>
                        <div class="badges-container">
                            ${supplier.materials.map(material => `
                                <span class="material-badge">${material}</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary">Edit</button>
                    <button class="btn btn-secondary">View Orders</button>
                </div>
            `;
            containers.suppliers.appendChild(card);
        });
    }

    function renderMaterialRequests() {
        containers.materials.innerHTML = '';
        data.materialRequests.forEach(request => {
            const statusClass = getStatusClass(request.status);
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-content">
                    <div class="card-header-with-badge">
                        <h3 class="card-title">${request.material}</h3>
                        <span class="badge ${statusClass}">${request.status}</span>
                    </div>
                    
                    <div class="card-info">
                        <div class="card-info-row">
                            <span class="card-info-label">Quantity:</span>
                            <span>${request.quantity} ${request.unit}</span>
                        </div>
                        <div class="card-info-row">
                            <span class="card-info-label">Supplier:</span>
                            <span>${request.supplier}</span>
                        </div>
                        <div class="card-info-row">
                            <span class="card-info-label">Request Date:</span>
                            <span>${request.requestDate}</span>
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-secondary">Track</button>
                    <button class="btn btn-secondary">Update Status</button>
                </div>
            `;
            containers.materials.appendChild(card);
        });
    }

    // Helper Functions
    function getStatusClass(status) {
        switch (status) {
            case 'Active':
            case 'Delivered':
                return 'badge-success';
            case 'Inactive':
            case 'Rejected':
                return 'badge-danger';
            case 'Pending':
                return 'badge-warning';
            case 'Approved':
                return 'badge-info';
            default:
                return '';
        }
    }

    // Initialize the page
    init();
});