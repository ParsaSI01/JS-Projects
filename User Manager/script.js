const form = document.getElementById('userForm');

const nameInput = document.getElementById('name');
const familyInput = document.getElementById('family');
const emailInput = document.getElementById('email');
const jobInput = document.getElementById('job');
const phoneInput = document.getElementById('phone');
const genderSelect = document.getElementById('gender');

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchEmail');

const importButton = document.getElementById('importButton');
const importFile = document.getElementById('importFile');
const exportButton = document.getElementById('exportButton');

const checkJobButton = document.getElementById('checkIfAllHaveJob');
const checkMaleButton = document.getElementById('checkIfAnyIsMale');

const usersTableBody = document.getElementById('usersTableBody');

const totalCount = document.getElementById('totalCount');
const jobCount = document.getElementById('jobCount');
const missingJobCount = document.getElementById('missingJobCount');

const recordCount = document.getElementById('recordCount');
const tableFooterCount = document.getElementById('tableFooterCount');

const formMessage = document.getElementById('formMessage');
const actionMessage = document.getElementById('actionMessage');

const STORAGE_KEY = 'company-users';

let users = loadUsers();

/* Storage */

function createId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeGender(gender) {
    const value = String(gender || '').toLowerCase();

    if (value === 'male' || value === 'female') {
        return value;
    }

    return '';
}

function isValidUser(user) {
    return (
        user &&
        typeof user.name === 'string' &&
        typeof user.family === 'string' &&
        typeof user.email === 'string' &&
        user.name.trim() !== '' &&
        user.family.trim() !== '' &&
        user.email.trim() !== ''
    );
}

function normalizeUser(user) {
    return {
        id: String(user.id || createId()),
        name: user.name.trim(),
        family: user.family.trim(),
        email: user.email.trim().toLowerCase(),
        job: typeof user.job === 'string' ? user.job.trim() : '',
        phone: typeof user.phone === 'string' ? user.phone.trim() : '',
        gender: normalizeGender(user.gender),
    };
}

function loadUsers() {
    try {
        const savedUsers = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

        if (!Array.isArray(savedUsers)) {
            return [];
        }

        return savedUsers.filter(isValidUser).map(normalizeUser);
    } catch {
        return [];
    }
}

function saveUsers() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
        return true;
    } catch {
        return false;
    }
}

/* Utilities */

function setMessage(element, message, state = 'success') {
    element.textContent = message;
    element.dataset.state = state;
    element.hidden = !message;
}

function formatCount(number) {
    return String(number).padStart(2, '0');
}

function getFullName(user) {
    return `${user.name} ${user.family}`;
}

function getInitials(user) {
    return `${user.name[0]}${user.family[0]}`.toUpperCase();
}

function getGenderLabel(gender) {
    const labels = {
        male: 'Male',
        female: 'Female',
    };

    return labels[gender] || 'Not specified';
}

/* Statistics */

function renderStats() {
    const total = users.length;

    const withJob = users.filter((user) => user.job.trim() !== '').length;

    totalCount.textContent = formatCount(total);
    jobCount.textContent = formatCount(withJob);
    missingJobCount.textContent = formatCount(total - withJob);

    tableFooterCount.textContent = `TOTAL: ${formatCount(total)}`;
}

/* Personnel table */

function getFilteredUsers() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        return users;
    }

    return users.filter((user) => {
        const searchableText = [user.name, user.family, user.email, user.job, user.phone].join(' ').toLowerCase();

        return searchableText.includes(query);
    });
}

function getAvatarTone(user) {
    const fullName = `${user.name}${user.family}`;

    const hash = [...fullName].reduce((total, character) => total + character.charCodeAt(0), 0);

    return hash % 4;
}

function createCell(value, className = '') {
    const cell = document.createElement('td');

    cell.textContent = value;
    cell.className = className;

    return cell;
}

function createPersonnelCell(user) {
    const cell = document.createElement('td');

    const container = document.createElement('div');
    container.className = 'employee-cell';

    const avatar = document.createElement('span');
    avatar.className = `employee-avatar tone-${getAvatarTone(user)}`;
    avatar.textContent = getInitials(user);
    avatar.setAttribute('aria-hidden', 'true');

    const name = document.createElement('span');
    name.className = 'employee-name';
    name.textContent = getFullName(user);

    container.append(avatar, name);
    cell.append(container);

    return cell;
}

function createActionCell(user) {
    const cell = document.createElement('td');
    cell.className = 'action-column';

    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'delete-button';
    button.textContent = 'Delete';
    button.dataset.userId = user.id;
    button.setAttribute('aria-label', `Delete record for ${getFullName(user)}`);

    cell.append(button);

    return cell;
}

function renderUsers() {
    usersTableBody.replaceChildren();

    const filteredUsers = getFilteredUsers();

    recordCount.textContent = `${filteredUsers.length} OF ${users.length} RECORDS`;

    if (filteredUsers.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.className = 'empty-table';
        cell.colSpan = 7;

        cell.textContent =
            users.length === 0
                ? 'No personnel records are currently available.'
                : 'No records match the specified search criteria.';

        row.append(cell);
        usersTableBody.append(row);

        return;
    }

    filteredUsers.forEach((user, index) => {
        const row = document.createElement('tr');

        row.append(
            createCell(formatCount(index + 1), 'number-cell'),
            createPersonnelCell(user),
            createCell(user.email, 'email-cell'),
            createCell(user.job || '—', 'job-cell'),
            createCell(user.phone || '—'),
            createCell(getGenderLabel(user.gender), 'gender-cell'),
            createActionCell(user)
        );

        usersTableBody.append(row);
    });
}

/* Personnel registration */

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const family = familyInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();

    if (!name || !family || !email) {
        setMessage(formMessage, 'Complete all mandatory fields before submitting the record.', 'error');

        return;
    }

    const emailExists = users.some((user) => user.email.toLowerCase() === email);

    if (emailExists) {
        setMessage(formMessage, 'A personnel record with this email address already exists.', 'error');

        emailInput.focus();
        return;
    }

    const newUser = {
        id: createId(),
        name,
        family,
        email,
        job: jobInput.value.trim(),
        phone: phoneInput.value.trim(),
        gender: genderSelect.value,
    };

    users.unshift(newUser);

    const saved = saveUsers();

    renderStats();
    renderUsers();

    form.reset();

    setMessage(
        formMessage,
        saved
            ? `Personnel record created successfully for ${getFullName(newUser)}.`
            : 'The record was created for this session, but browser storage could not be updated.',
        saved ? 'success' : 'error'
    );

    nameInput.focus();
});

/* Personnel search */

searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    renderUsers();
});

searchInput.addEventListener('input', renderUsers);

/* Record deletion */

usersTableBody.addEventListener('click', function (event) {
    const button = event.target.closest('.delete-button');

    if (!button) {
        return;
    }

    const userId = button.dataset.userId;

    users = users.filter((user) => user.id !== userId);

    const saved = saveUsers();

    renderStats();
    renderUsers();

    setMessage(
        actionMessage,
        saved
            ? 'Personnel record deleted successfully.'
            : 'The record was deleted for this session, but the changes could not be saved.',
        saved ? 'success' : 'error'
    );
});

/* Employment data audit */

checkJobButton.addEventListener('click', function () {
    if (users.length === 0) {
        setMessage(actionMessage, 'The audit cannot be completed because no personnel records are available.', 'error');

        return;
    }

    const allRecordsComplete = users.every((user) => user.job.trim() !== '');

    setMessage(
        actionMessage,
        allRecordsComplete
            ? 'Audit completed. All personnel records contain a specified position.'
            : 'Audit completed. Some personnel records are missing position information.',
        allRecordsComplete ? 'success' : 'error'
    );
});

/* Demographic data audit */

checkMaleButton.addEventListener('click', function () {
    if (users.length === 0) {
        setMessage(actionMessage, 'The audit cannot be completed because no personnel records are available.', 'error');

        return;
    }

    const maleRecordExists = users.some((user) => user.gender === 'male');

    setMessage(
        actionMessage,
        maleRecordExists
            ? 'Audit completed. At least one record specifies Male.'
            : 'Audit completed. No records currently specify Male.',
        maleRecordExists ? 'success' : 'error'
    );
});

/* JSON export */

function exportJSON() {
    const json = JSON.stringify(users, null, 4);

    const blob = new Blob([json], { type: 'application/json' });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'users.json';

    document.body.append(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    setMessage(actionMessage, `${users.length} personnel records exported successfully.`);
}

exportButton.addEventListener('click', exportJSON);

/* JSON import */

importButton.addEventListener('click', function () {
    importFile.click();
});

importFile.addEventListener('change', async function () {
    const file = importFile.files[0];

    if (!file) {
        return;
    }

    try {
        const content = await file.text();
        const importedUsers = JSON.parse(content);

        if (!Array.isArray(importedUsers)) {
            throw new Error('The JSON document must contain an array of personnel records.');
        }

        if (!importedUsers.every(isValidUser)) {
            throw new Error('The JSON document contains invalid personnel records.');
        }

        const normalizedUsers = importedUsers.map(normalizeUser);
        const mergedUsers = [...users];

        normalizedUsers.forEach((importedUser) => {
            const alreadyRegistered = mergedUsers.some((user) => user.email === importedUser.email);

            if (!alreadyRegistered) {
                mergedUsers.push(importedUser);
            }
        });

        const previousUsers = users;

        users = mergedUsers;

        if (!saveUsers()) {
            users = previousUsers;
            throw new Error('The imported records could not be saved in browser storage.');
        }

        renderStats();
        renderUsers();

        const importedCount = users.length - previousUsers.length;

        setMessage(
            actionMessage,
            importedCount > 0
                ? `${importedCount} personnel records imported successfully.`
                : 'Import completed. All records in the document already exist.',
            'success'
        );
    } catch (error) {
        setMessage(actionMessage, error.message || 'The JSON document could not be processed.', 'error');
    }

    importFile.value = '';
});

/* Navigation */

const navigationLinks = document.querySelectorAll('.nav-link');

navigationLinks.forEach((link) => {
    link.addEventListener('click', function () {
        navigationLinks.forEach((item) => item.classList.remove('active'));

        link.classList.add('active');
    });
});

/* Initial rendering */

renderStats();
renderUsers();
