// Asset Management System JavaScript

document.addEventListener('DOMContentLoaded', function () {

    initializeDataTables();
    setupSearchHandlers();
});

function initializeDataTables() {
    // Initialize all tables with DataTables
    const tables = ['#employeeTable', '#assetTable', '#categoryTable', '#stockTable', '#historyTable', '#assetHistoryTable'];

    tables.forEach(function (selector) {
        if ($(selector).length) {
            $(selector).DataTable({
                pageLength: 10,
                lengthMenu: [5, 10, 25, 50],
                dom: 'lBfrtip',
                buttons: [
                    {
                        extend: 'copy',
                        className: 'btn btn-sm btn-secondary'
                    },
                    {
                        extend: 'csv',
                        className: 'btn btn-sm btn-secondary'
                    },
                    {
                        extend: 'excel',
                        className: 'btn btn-sm btn-secondary'
                    },
                    {
                        extend: 'pdf',
                        className: 'btn btn-sm btn-secondary'
                    },
                    {
                        extend: 'print',
                        className: 'btn btn-sm btn-secondary'
                    }
                ],
                order: [[0, 'desc']],
                responsive: true,
                language: {
                    search: 'Filter:',
                    lengthMenu: 'Show _MENU_ entries',
                    info: 'Showing _START_ to _END_ of _TOTAL_ entries',
                    infoFiltered: '(filtered from _MAX_ total entries)'
                }
            });
        }
    });
}

function setupSearchHandlers() {
    // Employee search
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function () {
            const search = document.getElementById('searchInput')?.value || '';
            const status = document.getElementById('statusFilter')?.value || '';
            const category = document.getElementById('categoryFilter')?.value || '';

            let url = window.location.pathname + '?';

            if (search) url += 'search=' + encodeURIComponent(search) + '&';
            if (status) url += 'status=' + encodeURIComponent(status) + '&';
            if (category) url += 'category=' + encodeURIComponent(category) + '&';

            window.location.href = url.slice(0, -1);
        });
    }

    // Allow Enter key to trigger search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                searchBtn?.click();
            }
        });
    }
}

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(value);
}

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Confirm delete action
function confirmDelete(message = 'Are you sure you want to delete this?') {
    return confirm(message);
}
