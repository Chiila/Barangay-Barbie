/* ================================================
   BARANGAY BARBIE - DIGITAL CLEARANCE SYSTEM
   Role-Based Multi-Portal JavaScript
   ================================================ */

// ============================================
// APPLICATION DATA (Simulated Database)
// ============================================
const appData = {
    currentUser: null,
    applications: [
        {
            id: 'BCL-2024-0158',
            applicantId: 'RES-2024-0847',
            applicantName: 'Maria Clara Santos',
            applicantInitials: 'MC',
            address: '123 Sampaguita St., Purok 3, Barangay Barbie',
            contact: '09171234567',
            email: 'maria.santos@email.com',
            purpose: 'Employment',
            type: 'Regular Clearance',
            status: 'for-approval', // pending, validated, for-approval, approved, rejected
            dateSubmitted: '2024-12-15',
            dateValidated: '2024-12-15',
            dateApproved: null,
            validatedBy: 'Juan Dela Cruz',
            approvedBy: null,
            notes: ''
        },
        {
            id: 'BCL-2024-0157',
            applicantId: 'RES-2024-0512',
            applicantName: 'Pedro Garcia',
            applicantInitials: 'PG',
            address: '45 Rosal St., Purok 1, Barangay Barbie',
            contact: '09182345678',
            email: 'pedro.garcia@email.com',
            purpose: 'Business Permit',
            type: 'Business Clearance',
            status: 'pending',
            dateSubmitted: '2024-12-15',
            dateValidated: null,
            dateApproved: null,
            validatedBy: null,
            approvedBy: null,
            notes: ''
        },
        {
            id: 'BCL-2024-0156',
            applicantId: 'RES-2024-0847',
            applicantName: 'Maria Clara Santos',
            applicantInitials: 'MC',
            address: '123 Sampaguita St., Purok 3, Barangay Barbie',
            contact: '09171234567',
            email: 'maria.santos@email.com',
            purpose: 'Bank/Loan',
            type: 'Regular Clearance',
            status: 'approved',
            dateSubmitted: '2024-12-10',
            dateValidated: '2024-12-11',
            dateApproved: '2024-12-12',
            validatedBy: 'Juan Dela Cruz',
            approvedBy: 'Rosario Dela Cruz',
            notes: ''
        },
        {
            id: 'BCL-2024-0155',
            applicantId: 'RES-2024-0623',
            applicantName: 'Ana Reyes',
            applicantInitials: 'AR',
            address: '78 Orchid Lane, Purok 5, Barangay Barbie',
            contact: '09193456789',
            email: 'ana.reyes@email.com',
            purpose: 'Scholarship',
            type: 'Certificate of Indigency',
            status: 'for-approval',
            dateSubmitted: '2024-12-14',
            dateValidated: '2024-12-15',
            dateApproved: null,
            validatedBy: 'Juan Dela Cruz',
            approvedBy: null,
            notes: ''
        },
        {
            id: 'BCL-2024-0154',
            applicantId: 'RES-2024-0445',
            applicantName: 'Jose Cruz',
            applicantInitials: 'JC',
            address: '22 Dahlia St., Purok 2, Barangay Barbie',
            contact: '09204567890',
            email: 'jose.cruz@email.com',
            purpose: 'NBI Clearance',
            type: 'Regular Clearance',
            status: 'pending',
            dateSubmitted: '2024-12-16',
            dateValidated: null,
            dateApproved: null,
            validatedBy: null,
            approvedBy: null,
            notes: ''
        },
        {
            id: 'BCL-2024-0153',
            applicantId: 'RES-2024-0847',
            applicantName: 'Maria Clara Santos',
            applicantInitials: 'MC',
            address: '123 Sampaguita St., Purok 3, Barangay Barbie',
            contact: '09171234567',
            email: 'maria.santos@email.com',
            purpose: 'Employment',
            type: 'Regular Clearance',
            status: 'approved',
            dateSubmitted: '2024-11-20',
            dateValidated: '2024-11-21',
            dateApproved: '2024-11-22',
            validatedBy: 'Juan Dela Cruz',
            approvedBy: 'Rosario Dela Cruz',
            notes: ''
        },
        {
            id: 'BCL-2024-0152',
            applicantId: 'RES-2024-0778',
            applicantName: 'Rosa Mendoza',
            applicantInitials: 'RM',
            address: '56 Jasmine Ave., Purok 4, Barangay Barbie',
            contact: '09215678901',
            email: 'rosa.mendoza@email.com',
            purpose: 'Travel',
            type: 'Regular Clearance',
            status: 'pending',
            dateSubmitted: '2024-12-16',
            dateValidated: null,
            dateApproved: null,
            validatedBy: null,
            approvedBy: null,
            notes: ''
        },
        {
            id: 'BCL-2024-0151',
            applicantId: 'RES-2024-0847',
            applicantName: 'Maria Clara Santos',
            applicantInitials: 'MC',
            address: '123 Sampaguita St., Purok 3, Barangay Barbie',
            contact: '09171234567',
            email: 'maria.santos@email.com',
            purpose: 'Scholarship',
            type: 'Certificate of Indigency',
            status: 'approved',
            dateSubmitted: '2024-10-15',
            dateValidated: '2024-10-16',
            dateApproved: '2024-10-17',
            validatedBy: 'Juan Dela Cruz',
            approvedBy: 'Rosario Dela Cruz',
            notes: ''
        },
        {
            id: 'BCL-2024-0150',
            applicantId: 'RES-2024-0334',
            applicantName: 'Carlos Tan',
            applicantInitials: 'CT',
            address: '89 Lily St., Purok 6, Barangay Barbie',
            contact: '09226789012',
            email: 'carlos.tan@email.com',
            purpose: 'Police Clearance',
            type: 'Regular Clearance',
            status: 'for-approval',
            dateSubmitted: '2024-12-15',
            dateValidated: '2024-12-16',
            dateApproved: null,
            validatedBy: 'Juan Dela Cruz',
            approvedBy: null,
            notes: ''
        }
    ],
    users: {
        citizen: {
            id: 'RES-2024-0847',
            name: 'Maria Clara Santos',
            initials: 'MC',
            email: 'maria.santos@email.com',
            role: 'citizen'
        },
        staff: {
            id: 'STF-2024-0012',
            name: 'Juan Dela Cruz',
            initials: 'JD',
            email: 'juan.delacruz@brgybarbie.gov.ph',
            role: 'staff'
        },
        admin: {
            id: 'ADM-2024-0001',
            name: 'Rosario Dela Cruz',
            initials: 'RD',
            email: 'rosario.delacruz@brgybarbie.gov.ph',
            role: 'admin'
        }
    }
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateDates();
    setupEventListeners();
}

function updateDates() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('en-US', options);
    
    const staffDate = document.getElementById('staff-current-date');
    const adminDate = document.getElementById('admin-current-date');
    
    if (staffDate) staffDate.textContent = dateStr;
    if (adminDate) adminDate.textContent = dateStr;
}

function setupEventListeners() {
    // Purpose dropdown toggle for "Other"
    const purposeSelect = document.getElementById('app-purpose');
    if (purposeSelect) {
        purposeSelect.addEventListener('change', function() {
            const otherGroup = document.getElementById('other-purpose-group');
            if (this.value === 'Other') {
                otherGroup.style.display = 'block';
            } else {
                otherGroup.style.display = 'none';
            }
        });
    }
    
    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const parent = this.closest('.filter-tabs');
            parent.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            // Implement filter logic based on data-filter attribute
        });
    });
}

// ============================================
// AUTHENTICATION
// ============================================
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.toLowerCase();
    const password = document.getElementById('password').value;
    const role = document.querySelector('input[name="role"]:checked').value;
    
    // Simple validation (demo purposes)
    if (username && password) {
        appData.currentUser = appData.users[role];
        
        showToast(`Welcome, ${appData.currentUser.name}!`, 'success');
        
        setTimeout(() => {
            // Hide login screen
            document.getElementById('login-screen').classList.remove('active');
            
            // Show appropriate portal
            if (role === 'citizen') {
                showCitizenPortal();
            } else if (role === 'staff') {
                showStaffPortal();
            } else if (role === 'admin') {
                showAdminPortal();
            }
        }, 500);
    } else {
        showToast('Please enter valid credentials.', 'error');
    }
}

function handleLogout() {
    showToast('Logged out successfully.', 'success');
    
    setTimeout(() => {
        // Hide all portals
        document.getElementById('citizen-portal').classList.add('hidden');
        document.getElementById('staff-portal').classList.add('hidden');
        document.getElementById('admin-portal').classList.add('hidden');
        
        // Show login screen
        document.getElementById('login-screen').classList.add('active');
        
        // Reset login form
        document.getElementById('login-form').reset();
        
        // Reset current user
        appData.currentUser = null;
    }, 500);
}

// ============================================
// PORTAL MANAGEMENT
// ============================================
function showCitizenPortal() {
    document.getElementById('citizen-portal').classList.remove('hidden');
    document.getElementById('citizen-greeting').textContent = appData.currentUser.name.split(' ')[0];
    populateCitizenDashboard();
    populateMyApplications();
    populateMyCertificates();
}

function showStaffPortal() {
    document.getElementById('staff-portal').classList.remove('hidden');
    populateStaffDashboard();
    populateValidationQueue();
    populateProcessedApplications();
    populateSearchResults();
}

function showAdminPortal() {
    document.getElementById('admin-portal').classList.remove('hidden');
    populateAdminDashboard();
    populateApprovalQueue();
    populateAllRecords();
    generateCertificateQR();
}

// ============================================
// SCREEN NAVIGATION
// ============================================
function showCitizenScreen(screenId) {
    const portal = document.getElementById('citizen-portal');
    portal.querySelectorAll('.screen').forEach(s => {
        s.classList.add('hidden');
        s.classList.remove('active');
    });
    document.getElementById(screenId).classList.remove('hidden');
    document.getElementById(screenId).classList.add('active');
    
    // Update nav
    portal.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('onclick')?.includes(screenId)) {
            item.classList.add('active');
        }
    });
}

function showStaffScreen(screenId) {
    const portal = document.getElementById('staff-portal');
    portal.querySelectorAll('.screen').forEach(s => {
        s.classList.add('hidden');
        s.classList.remove('active');
    });
    document.getElementById(screenId).classList.remove('hidden');
    document.getElementById(screenId).classList.add('active');
    
    // Update nav
    portal.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('onclick')?.includes(screenId)) {
            item.classList.add('active');
        }
    });
}

function showAdminScreen(screenId) {
    const portal = document.getElementById('admin-portal');
    portal.querySelectorAll('.screen').forEach(s => {
        s.classList.add('hidden');
        s.classList.remove('active');
    });
    document.getElementById(screenId).classList.remove('hidden');
    document.getElementById(screenId).classList.add('active');
    
    // Update nav
    portal.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('onclick')?.includes(screenId)) {
            item.classList.add('active');
        }
    });
    
    if (screenId === 'admin-certificate') {
        generateCertificateQR();
    }
}

// Show Access Denied Message (for restricted features in Staff portal)
function showAccessDenied(feature) {
    event.preventDefault();
    showModal(
        '🔒 Access Restricted',
        `<div style="text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 20px;">🚫</div>
            <h3 style="color: var(--rejected); margin-bottom: 16px;">Permission Denied</h3>
            <p style="margin-bottom: 16px;">You do not have permission to access <strong>"${feature}"</strong>.</p>
            <div style="background: var(--rejected-light); padding: 16px; border-radius: 10px; margin-bottom: 16px;">
                <p style="font-size: 0.9rem; color: var(--rejected-dark);">
                    <strong>Your Access Level:</strong> Processing (Staff)<br>
                    <strong>Required Level:</strong> Full Administrative (Admin)
                </p>
            </div>
            <p style="font-size: 0.85rem; color: var(--gray-500);">
                Contact your administrator if you need access to this feature.
            </p>
        </div>`,
        [
            { text: 'Understood', class: 'btn-secondary', action: closeModal }
        ]
    );
}

// Show Notification (for various messages)
function showNotification(message, type = 'info') {
    showToast(message, type);
}

// ============================================
// CITIZEN FUNCTIONS
// ============================================
function populateCitizenDashboard() {
    const userApps = appData.applications.filter(a => a.applicantId === appData.currentUser.id);
    
    // Update stats
    document.getElementById('stat-pending').textContent = userApps.filter(a => a.status === 'pending').length;
    document.getElementById('stat-processing').textContent = userApps.filter(a => ['validated', 'for-approval'].includes(a.status)).length;
    document.getElementById('stat-approved').textContent = userApps.filter(a => a.status === 'approved').length;
    document.getElementById('stat-total').textContent = userApps.length;
    
    // Recent applications
    const recentContainer = document.getElementById('citizen-recent-apps');
    const recent = userApps.slice(0, 3);
    
    recentContainer.innerHTML = recent.map(app => `
        <div class="application-item">
            <div class="app-info">
                <h4>${app.id}</h4>
                <p>${app.type} - ${app.purpose}</p>
            </div>
            <div class="app-status">
                <span class="status-badge ${app.status}">${formatStatus(app.status)}</span>
                <p style="font-size: 0.8rem; color: var(--gray-400); margin-top: 4px;">${formatDate(app.dateSubmitted)}</p>
            </div>
        </div>
    `).join('');
}

function populateMyApplications() {
    const userApps = appData.applications.filter(a => a.applicantId === appData.currentUser.id);
    const container = document.getElementById('my-applications-list');
    
    container.innerHTML = userApps.map(app => `
        <div class="application-card">
            <div class="app-card-header">
                <span class="app-id">${app.id}</span>
                <span class="status-badge ${app.status}">${formatStatus(app.status)}</span>
            </div>
            <div class="app-card-body">
                <h4>${app.type}</h4>
                <div class="app-details">
                    <div class="app-detail">
                        <span class="label">Purpose: </span>
                        <span class="value">${app.purpose}</span>
                    </div>
                    <div class="app-detail">
                        <span class="label">Filed: </span>
                        <span class="value">${formatDate(app.dateSubmitted)}</span>
                    </div>
                </div>
            </div>
            <div class="app-card-actions">
                <button class="btn btn-outline btn-small" onclick="viewApplicationDetails('${app.id}')">View Details</button>
                ${app.status === 'approved' ? `<button class="btn btn-primary btn-small" onclick="downloadCertificate('${app.id}')">📥 Download</button>` : ''}
            </div>
        </div>
    `).join('');
}

function populateMyCertificates() {
    const approvedApps = appData.applications.filter(a => 
        a.applicantId === appData.currentUser.id && a.status === 'approved'
    );
    const container = document.getElementById('my-certificates-list');
    
    container.innerHTML = approvedApps.map(app => `
        <div class="certificate-card">
            <div class="cert-icon">📜</div>
            <h4>${app.type}</h4>
            <p>Purpose: ${app.purpose}</p>
            <p class="cert-date">Issued: ${formatDate(app.dateApproved)}</p>
            <button class="btn btn-primary btn-small btn-full" onclick="viewCertificate('${app.id}')">
                View Certificate
            </button>
        </div>
    `).join('');
}

// Application Steps
let currentStep = 1;

function nextStep(step) {
    if (step === 3) {
        updateReviewData();
    }
    
    document.getElementById(`step-${currentStep}`).classList.add('hidden');
    document.getElementById(`step-${step}`).classList.remove('hidden');
    
    // Update step indicators
    document.querySelectorAll('.app-step').forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i + 1 < step) s.classList.add('completed');
        if (i + 1 === step) s.classList.add('active');
    });
    
    currentStep = step;
}

function prevStep(step) {
    document.getElementById(`step-${currentStep}`).classList.add('hidden');
    document.getElementById(`step-${step}`).classList.remove('hidden');
    
    document.querySelectorAll('.app-step').forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i + 1 < step) s.classList.add('completed');
        if (i + 1 === step) s.classList.add('active');
    });
    
    currentStep = step;
}

function updateReviewData() {
    const lastName = document.getElementById('app-lastname').value;
    const firstName = document.getElementById('app-firstname').value;
    const middleName = document.getElementById('app-middlename').value;
    
    document.getElementById('review-name').textContent = `${lastName}, ${firstName} ${middleName}`;
    document.getElementById('review-address').textContent = document.getElementById('app-address').value;
    document.getElementById('review-contact').textContent = document.getElementById('app-contact').value;
    document.getElementById('review-email').textContent = document.getElementById('app-email').value;
    document.getElementById('review-purpose').textContent = document.getElementById('app-purpose').value;
    document.getElementById('review-type').textContent = document.getElementById('app-type').value;
}

function submitCitizenApplication(event) {
    event.preventDefault();
    
    // Generate new application ID
    const newId = `BCL-2024-${String(appData.applications.length + 159).padStart(4, '0')}`;
    
    const newApp = {
        id: newId,
        applicantId: appData.currentUser.id,
        applicantName: appData.currentUser.name,
        applicantInitials: appData.currentUser.initials,
        address: document.getElementById('app-address').value,
        contact: document.getElementById('app-contact').value,
        email: document.getElementById('app-email').value,
        purpose: document.getElementById('app-purpose').value,
        type: document.getElementById('app-type').value,
        status: 'pending',
        dateSubmitted: new Date().toISOString().split('T')[0],
        dateValidated: null,
        dateApproved: null,
        validatedBy: null,
        approvedBy: null,
        notes: ''
    };
    
    appData.applications.unshift(newApp);
    
    showModal(
        '✅ Application Submitted!',
        `<div style="text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 20px;">📄</div>
            <p style="font-size: 1.1rem; margin-bottom: 15px;">Your clearance application has been submitted successfully!</p>
            <div style="background: var(--gray-50); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                <p style="color: var(--gray-500); margin-bottom: 8px;">Your Application ID:</p>
                <p style="font-size: 1.5rem; font-weight: 700; color: var(--citizen-primary);">${newId}</p>
            </div>
            <p style="font-size: 0.9rem; color: var(--gray-500);">
                Please save this reference number for tracking your application status.
                You will receive email updates at: <strong>${newApp.email}</strong>
            </p>
        </div>`,
        [
            { text: 'View My Applications', class: 'btn-primary', action: () => { closeModal(); showCitizenScreen('citizen-my-applications'); populateMyApplications(); populateCitizenDashboard(); }}
        ]
    );
    
    // Reset form
    currentStep = 1;
    document.querySelectorAll('.app-step').forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i === 0) s.classList.add('active');
    });
    document.querySelectorAll('.form-step').forEach((s, i) => {
        s.classList.add('hidden');
        if (i === 0) s.classList.remove('hidden');
    });
}

// ============================================
// STAFF FUNCTIONS
// ============================================
function populateStaffDashboard() {
    const pending = appData.applications.filter(a => a.status === 'pending');
    
    // Update badge
    document.getElementById('validation-count').textContent = pending.length;
    
    // Populate preview
    const previewContainer = document.getElementById('staff-validation-preview');
    previewContainer.innerHTML = pending.slice(0, 3).map(app => `
        <div class="application-item">
            <div class="app-info">
                <h4>${app.id} - ${app.applicantName}</h4>
                <p>${app.type} for ${app.purpose}</p>
            </div>
            <div class="app-status">
                <span class="status-badge pending">Pending</span>
            </div>
        </div>
    `).join('');
}

function populateValidationQueue() {
    const pending = appData.applications.filter(a => a.status === 'pending');
    const container = document.getElementById('staff-validation-list');
    
    container.innerHTML = pending.map(app => `
        <div class="validation-card">
            <div class="validation-header">
                <span class="validation-id">${app.id}</span>
                <span class="status-badge pending">Pending Validation</span>
            </div>
            <div class="validation-body">
                <div class="applicant-info">
                    <div class="applicant-avatar">${app.applicantInitials}</div>
                    <div>
                        <h4>${app.applicantName}</h4>
                        <p>${app.address}</p>
                    </div>
                </div>
                <div class="validation-details">
                    <div class="detail-item">
                        <span class="label">Purpose</span>
                        <span class="value">${app.purpose}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Type</span>
                        <span class="value">${app.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Date Filed</span>
                        <span class="value">${formatDate(app.dateSubmitted)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Contact</span>
                        <span class="value">${app.contact}</span>
                    </div>
                </div>
            </div>
            <div class="validation-actions">
                <button class="btn btn-outline btn-small" onclick="viewApplicationDetails('${app.id}')">View Details</button>
                <button class="btn btn-success btn-small" onclick="validateApplication('${app.id}')">✓ Validate & Forward</button>
            </div>
        </div>
    `).join('');
}

function validateApplication(appId) {
    const app = appData.applications.find(a => a.id === appId);
    
    showModal(
        'Validate Application',
        `<p>You are about to validate and forward this application to Admin for approval:</p>
        <div style="background: var(--gray-50); padding: 16px; border-radius: 8px; margin: 16px 0;">
            <p><strong>${app.id}</strong></p>
            <p>${app.applicantName}</p>
            <p style="color: var(--gray-500); font-size: 0.9rem;">${app.type} - ${app.purpose}</p>
        </div>
        <div class="form-group" style="margin-top: 16px;">
            <label>Validation Notes (Optional)</label>
            <textarea id="validation-notes" placeholder="Add any notes for admin review..." style="width: 100%; min-height: 80px; padding: 12px; border: 1px solid var(--gray-200); border-radius: 8px; font-family: inherit;"></textarea>
        </div>`,
        [
            { text: 'Cancel', class: 'btn-secondary', action: closeModal },
            { text: 'Validate & Forward', class: 'btn-success', action: () => {
                app.status = 'for-approval';
                app.dateValidated = new Date().toISOString().split('T')[0];
                app.validatedBy = appData.currentUser.name;
                app.notes = document.getElementById('validation-notes')?.value || '';
                
                closeModal();
                showToast(`Application ${appId} validated and forwarded to Admin!`, 'success');
                populateValidationQueue();
                populateStaffDashboard();
            }}
        ]
    );
}

function populateProcessedApplications() {
    const processed = appData.applications.filter(a => 
        a.validatedBy === appData.currentUser?.name || 
        ['for-approval', 'approved', 'rejected'].includes(a.status)
    );
    
    const tbody = document.querySelector('#staff-processed-table tbody');
    tbody.innerHTML = processed.map(app => `
        <tr>
            <td><strong>${app.id}</strong></td>
            <td>${app.applicantName}</td>
            <td>${app.purpose}</td>
            <td>${app.dateValidated ? formatDate(app.dateValidated) : '-'}</td>
            <td><span class="status-badge ${app.status}">${formatStatus(app.status)}</span></td>
        </tr>
    `).join('');
}

function populateSearchResults() {
    const tbody = document.querySelector('#staff-search-results tbody');
    tbody.innerHTML = appData.applications.map(app => `
        <tr>
            <td><strong>${app.id}</strong></td>
            <td>${app.applicantName}</td>
            <td>${app.type}</td>
            <td>${app.purpose}</td>
            <td>${formatDate(app.dateSubmitted)}</td>
            <td><span class="status-badge ${app.status}">${formatStatus(app.status)}</span></td>
        </tr>
    `).join('');
}

// ============================================
// ADMIN FUNCTIONS
// ============================================
function populateAdminDashboard() {
    const forApproval = appData.applications.filter(a => a.status === 'for-approval');
    document.getElementById('approval-count').textContent = forApproval.length;
}

function populateApprovalQueue() {
    const forApproval = appData.applications.filter(a => a.status === 'for-approval');
    const container = document.getElementById('admin-approval-list');
    
    container.innerHTML = forApproval.map(app => `
        <div class="approval-card">
            <div class="approval-header">
                <span class="approval-id">${app.id}</span>
                <span class="status-badge for-approval">For Approval</span>
            </div>
            <div class="approval-body">
                <div class="applicant-info">
                    <div class="applicant-avatar">${app.applicantInitials}</div>
                    <div>
                        <h4>${app.applicantName}</h4>
                        <p>${app.address}</p>
                    </div>
                </div>
                <div class="approval-details">
                    <div class="detail-item">
                        <span class="label">Purpose</span>
                        <span class="value">${app.purpose}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Type</span>
                        <span class="value">${app.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Validated By</span>
                        <span class="value">${app.validatedBy}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Date Validated</span>
                        <span class="value">${formatDate(app.dateValidated)}</span>
                    </div>
                </div>
                ${app.notes ? `<p style="margin-top: 12px; padding: 12px; background: var(--gray-50); border-radius: 8px; font-size: 0.9rem;"><strong>Staff Notes:</strong> ${app.notes}</p>` : ''}
            </div>
            <div class="approval-actions">
                <button class="btn btn-outline btn-small" onclick="viewApplicationDetails('${app.id}')">View Details</button>
                <button class="btn btn-danger btn-small" onclick="rejectApplication('${app.id}')">✗ Reject</button>
                <button class="btn btn-success btn-small" onclick="approveApplication('${app.id}')">✓ Approve</button>
            </div>
        </div>
    `).join('');
}

function approveApplication(appId) {
    const app = appData.applications.find(a => a.id === appId);
    
    showModal(
        'Approve Application',
        `<div style="text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 16px;">✅</div>
            <p style="margin-bottom: 16px;">Approve this clearance application?</p>
            <div style="background: var(--approved-light); padding: 16px; border-radius: 8px;">
                <p><strong>${app.id}</strong></p>
                <p>${app.applicantName}</p>
                <p style="font-size: 0.9rem;">${app.type} - ${app.purpose}</p>
            </div>
            <p style="margin-top: 16px; font-size: 0.9rem; color: var(--gray-500);">
                This will generate a certificate and notify the applicant via email.
            </p>
        </div>`,
        [
            { text: 'Cancel', class: 'btn-secondary', action: closeModal },
            { text: 'Approve & Generate Certificate', class: 'btn-success', action: () => {
                app.status = 'approved';
                app.dateApproved = new Date().toISOString().split('T')[0];
                app.approvedBy = appData.currentUser.name;
                
                closeModal();
                showToast(`Application ${appId} approved! Certificate generated.`, 'success');
                populateApprovalQueue();
                populateAdminDashboard();
                populateAllRecords();
                
                // Show certificate
                setTimeout(() => {
                    updateCertificateData(app);
                    showAdminScreen('admin-certificate');
                }, 1000);
            }}
        ]
    );
}

function rejectApplication(appId) {
    const app = appData.applications.find(a => a.id === appId);
    
    showModal(
        'Reject Application',
        `<div>
            <p style="margin-bottom: 16px;">Reject this clearance application?</p>
            <div style="background: var(--rejected-light); padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                <p><strong>${app.id}</strong></p>
                <p>${app.applicantName}</p>
            </div>
            <div class="form-group">
                <label>Reason for Rejection *</label>
                <textarea id="rejection-reason" required placeholder="Enter the reason for rejection..." style="width: 100%; min-height: 100px; padding: 12px; border: 1px solid var(--gray-200); border-radius: 8px; font-family: inherit;"></textarea>
            </div>
        </div>`,
        [
            { text: 'Cancel', class: 'btn-secondary', action: closeModal },
            { text: 'Reject Application', class: 'btn-danger', action: () => {
                const reason = document.getElementById('rejection-reason')?.value;
                if (!reason) {
                    showToast('Please enter a reason for rejection.', 'error');
                    return;
                }
                
                app.status = 'rejected';
                app.notes = `Rejected: ${reason}`;
                
                closeModal();
                showToast(`Application ${appId} has been rejected.`, 'warning');
                populateApprovalQueue();
                populateAdminDashboard();
                populateAllRecords();
            }}
        ]
    );
}

function populateAllRecords() {
    const tbody = document.getElementById('admin-records-body');
    
    tbody.innerHTML = appData.applications.map(app => `
        <tr>
            <td><strong>${app.id}</strong></td>
            <td>${app.applicantName}</td>
            <td>${app.type}</td>
            <td>${app.purpose}</td>
            <td>${formatDate(app.dateSubmitted)}</td>
            <td><span class="status-badge ${app.status}">${formatStatus(app.status)}</span></td>
            <td>
                <button class="btn-icon" title="View" onclick="viewApplicationDetails('${app.id}')">👁️</button>
                ${app.status === 'approved' ? `<button class="btn-icon" title="Print" onclick="viewCertificate('${app.id}')">🖨️</button>` : ''}
            </td>
        </tr>
    `).join('');
}

function updateCertificateData(app) {
    document.getElementById('cert-name').textContent = app.applicantName.toUpperCase();
    document.getElementById('cert-address').textContent = app.address;
    document.getElementById('cert-purpose').textContent = app.purpose.toUpperCase();
    document.getElementById('cert-control').textContent = app.id;
    
    const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const issueDate = new Date(app.dateApproved);
    document.getElementById('cert-date').textContent = issueDate.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    
    generateCertificateQR();
}

// ============================================
// QR CODE FUNCTIONS
// ============================================
function generateCertificateQR() {
    const qrContainer = document.getElementById('cert-qr-code');
    if (qrContainer && typeof QRCode !== 'undefined') {
        qrContainer.innerHTML = '';
        
        const controlNo = document.getElementById('cert-control')?.textContent || 'BCL-2024-0156';
        const verificationData = JSON.stringify({
            ref: controlNo,
            verify: `https://brgy-barbie.gov.ph/verify/${controlNo}`,
            issued: new Date().toISOString()
        });
        
        QRCode.toCanvas(qrContainer, verificationData, {
            width: 120,
            height: 120,
            color: {
                dark: '#880e4f',
                light: '#ffffff'
            }
        }, function(error) {
            if (error) console.error(error);
        });
    }
}

function verifyCertificate() {
    const controlNo = document.getElementById('verify-control-input').value.trim().toUpperCase();
    const resultDiv = document.getElementById('verification-result');
    
    if (!controlNo) {
        showToast('Please enter a control number.', 'error');
        return;
    }
    
    const app = appData.applications.find(a => a.id === controlNo && a.status === 'approved');
    
    if (app) {
        resultDiv.className = 'verification-result valid';
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 2.5rem; margin-bottom: 12px;">✅</div>
                <h4 style="color: var(--approved); margin-bottom: 12px;">VERIFIED - AUTHENTIC</h4>
                <div style="text-align: left; background: white; padding: 16px; border-radius: 8px;">
                    <p><strong>Control No:</strong> ${app.id}</p>
                    <p><strong>Name:</strong> ${app.applicantName}</p>
                    <p><strong>Type:</strong> ${app.type}</p>
                    <p><strong>Issued:</strong> ${formatDate(app.dateApproved)}</p>
                    <p><strong>Status:</strong> <span style="color: var(--approved);">Valid</span></p>
                </div>
            </div>
        `;
        showToast('Certificate verified successfully!', 'success');
    } else {
        resultDiv.className = 'verification-result invalid';
        resultDiv.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 2.5rem; margin-bottom: 12px;">❌</div>
                <h4 style="color: var(--rejected); margin-bottom: 8px;">NOT FOUND / INVALID</h4>
                <p style="font-size: 0.9rem;">This control number could not be verified. The document may be invalid, expired, or fake.</p>
            </div>
        `;
        showToast('Certificate verification failed!', 'error');
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatStatus(status) {
    const statusMap = {
        'pending': 'Pending',
        'validated': 'Validated',
        'for-approval': 'For Approval',
        'approved': 'Approved',
        'rejected': 'Rejected'
    };
    return statusMap[status] || status;
}

function formatDate(dateStr) {
    if (!dateStr) return '-';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
}

function viewApplicationDetails(appId) {
    const app = appData.applications.find(a => a.id === appId);
    
    showModal(
        `Application Details - ${app.id}`,
        `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Applicant Name</p>
                <p style="font-weight: 600;">${app.applicantName}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Status</p>
                <span class="status-badge ${app.status}">${formatStatus(app.status)}</span>
            </div>
            <div style="grid-column: 1 / -1;">
                <p style="color: var(--gray-500); font-size: 0.85rem;">Address</p>
                <p style="font-weight: 600;">${app.address}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Contact</p>
                <p style="font-weight: 600;">${app.contact}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Email</p>
                <p style="font-weight: 600;">${app.email}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Type</p>
                <p style="font-weight: 600;">${app.type}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Purpose</p>
                <p style="font-weight: 600;">${app.purpose}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Date Submitted</p>
                <p style="font-weight: 600;">${formatDate(app.dateSubmitted)}</p>
            </div>
            <div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Date Validated</p>
                <p style="font-weight: 600;">${app.dateValidated ? formatDate(app.dateValidated) : 'Pending'}</p>
            </div>
            ${app.validatedBy ? `<div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Validated By</p>
                <p style="font-weight: 600;">${app.validatedBy}</p>
            </div>` : ''}
            ${app.approvedBy ? `<div>
                <p style="color: var(--gray-500); font-size: 0.85rem;">Approved By</p>
                <p style="font-weight: 600;">${app.approvedBy}</p>
            </div>` : ''}
        </div>`,
        [
            { text: 'Close', class: 'btn-secondary', action: closeModal }
        ]
    );
}

function viewCertificate(appId) {
    const app = appData.applications.find(a => a.id === appId);
    if (app) {
        updateCertificateData(app);
        if (appData.currentUser.role === 'admin') {
            showAdminScreen('admin-certificate');
        } else {
            // For citizens, show in modal or redirect
            showModal(
                'Certificate Preview',
                `<div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 16px;">📜</div>
                    <p>Your certificate is ready!</p>
                    <p style="margin: 16px 0; padding: 16px; background: var(--gray-50); border-radius: 8px;">
                        <strong>${app.id}</strong><br>
                        ${app.type}<br>
                        Issued: ${formatDate(app.dateApproved)}
                    </p>
                </div>`,
                [
                    { text: 'Close', class: 'btn-secondary', action: closeModal },
                    { text: 'Download PDF', class: 'btn-primary', action: () => { closeModal(); showToast('Certificate downloaded!', 'success'); }}
                ]
            );
        }
    }
}

function downloadCertificate(appId) {
    showToast(`Downloading certificate ${appId}...`, 'success');
}

function exportRecords() {
    showToast('Exporting records to CSV...', 'success');
    setTimeout(() => {
        showToast('Records exported successfully!', 'success');
    }, 1500);
}

function generateReport(type) {
    showToast(`Generating ${type} report...`, 'success');
    setTimeout(() => {
        showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated!`, 'success');
    }, 1500);
}

function showAddUserModal() {
    showModal(
        'Add New User',
        `<form>
            <div class="form-group">
                <label>Full Name *</label>
                <input type="text" placeholder="Enter full name" required>
            </div>
            <div class="form-group">
                <label>Email *</label>
                <input type="email" placeholder="Enter email address" required>
            </div>
            <div class="form-group">
                <label>Role *</label>
                <select required>
                    <option value="citizen">Citizen</option>
                    <option value="staff">Staff</option>
                </select>
            </div>
        </form>`,
        [
            { text: 'Cancel', class: 'btn-secondary', action: closeModal },
            { text: 'Add User', class: 'btn-primary', action: () => { closeModal(); showToast('User added successfully!', 'success'); }}
        ]
    );
}

function showRegistrationModal() {
    showModal(
        'New Citizen Registration',
        `<form>
            <div class="form-group">
                <label>Full Name *</label>
                <input type="text" placeholder="Last Name, First Name M.I." required>
            </div>
            <div class="form-group">
                <label>Email *</label>
                <input type="email" placeholder="Enter email address" required>
            </div>
            <div class="form-group">
                <label>Contact Number *</label>
                <input type="tel" placeholder="09XX XXX XXXX" required>
            </div>
            <div class="form-group">
                <label>Address in Barangay Barbie *</label>
                <input type="text" placeholder="Complete address" required>
            </div>
            <div class="form-group">
                <label>Password *</label>
                <input type="password" placeholder="Create password" required>
            </div>
        </form>`,
        [
            { text: 'Cancel', class: 'btn-secondary', action: closeModal },
            { text: 'Register', class: 'btn-primary', action: () => { closeModal(); showToast('Registration successful! Please login.', 'success'); }}
        ]
    );
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon');
    
    toastMessage.textContent = message;
    toastIcon.textContent = type === 'success' ? '✓' : type === 'error' ? '✕' : '⚠';
    
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// MODAL FUNCTIONS
// ============================================
function showModal(title, content, buttons = []) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalFooter = document.getElementById('modal-footer');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    
    modalFooter.innerHTML = '';
    buttons.forEach(btn => {
        const button = document.createElement('button');
        button.className = `btn ${btn.class}`;
        button.textContent = btn.text;
        button.onclick = btn.action;
        modalFooter.appendChild(button);
    });
    
    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
}

// Close modal on outside click
document.addEventListener('click', function(e) {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});
