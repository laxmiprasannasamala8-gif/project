       // Tab Navigation
        const navTabs = document.querySelectorAll('.nav-tab');
        const pageContents = document.querySelectorAll('.page-content');

        navTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs and contents
                navTabs.forEach(t => t.classList.remove('active'));
                pageContents.forEach(p => p.classList.remove('active'));

                // Add active class to clicked tab and corresponding content
                tab.classList.add('active');
                const tabName = tab.getAttribute('data-tab');
                document.getElementById(tabName).classList.add('active');
            });
        });

        // Notification Toast Function
        function showNotification(message, type = 'success') {
            const toast = document.getElementById('notification');
            toast.textContent = message;
            toast.classList.add('show');
            if (type === 'error') {
                toast.style.backgroundColor = '#d13438';
            } else if (type === 'warning') {
                toast.style.backgroundColor = '#ffb900';
            } else {
                toast.style.backgroundColor = '#0078d4';
            }
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Settings Form Functions
        function saveBookingSettings() {
            showNotification('Booking preferences saved successfully!');
        }

        function savePricingSettings() {
            showNotification('Pricing settings saved successfully!');
        }

        function updateBilling() {
            showNotification('Billing information updated!');
        }

        function deactivateAccount() {
            if (confirm('Are you sure you want to deactivate your account? You can reactivate it later.')) {
                showNotification('Account deactivated', 'warning');
            }
        }

        function deleteAccount() {
            if (confirm('WARNING: This action is irreversible. All your data will be permanently deleted. Are you sure?')) {
                showNotification('Account deletion initiated', 'error');
            }
        }