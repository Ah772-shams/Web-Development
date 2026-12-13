const storageKey = 'a7-registrations';

function readRegistrations() {
    try {
        const registrations = JSON.parse(localStorage.getItem(storageKey));
        return Array.isArray(registrations) ? registrations : [];
    } catch (error) {
        return [];
    }
}

function saveRegistrations(registrations) {
    localStorage.setItem(storageKey, JSON.stringify(registrations));
}

const form = document.querySelector('#entry-form');
const formStatus = document.querySelector('#form-status');

if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const rowData = {};
        const formData = new FormData(form);

        formData.forEach(function (value, key) {
            rowData[key] = String(value);
        });

        rowData.submittedAt = new Date().toISOString();

        const registrations = readRegistrations();
        registrations.push(rowData);
        saveRegistrations(registrations);

        form.reset();
        if (formStatus) {
            formStatus.textContent = 'Registration saved.';
        }
        form.querySelector('input:not([type="hidden"])').focus();
    });
}

const tableRows = document.querySelector('#table-rows');
const clearButton = document.querySelector('#clear-table');
const tableStatus = document.querySelector('#table-status');

function addRow(data) {
    if (!tableRows) {
        return;
    }

    const row = document.createElement('tr');
    const columns = tableRows.closest('table')
        .querySelectorAll('thead th[data-field]');

    columns.forEach(function (column) {
        const fieldName = column.dataset.field;
        const cell = document.createElement('td');
        cell.textContent = fieldName === 'password' ? '' : (data[fieldName] || '');
        row.appendChild(cell);
    });

    tableRows.appendChild(row);
}

if (tableRows) {
    readRegistrations().forEach(addRow);
}

if (clearButton) {
    clearButton.addEventListener('click', function () {
        localStorage.removeItem(storageKey);
        if (tableRows) {
            tableRows.innerHTML = '';
        }
        if (tableStatus) {
            tableStatus.textContent = 'Saved registrations cleared.';
        }
    });
}
