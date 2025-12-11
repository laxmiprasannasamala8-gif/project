       function filterNotifications(filterCategory) {
            const buttons = document.querySelectorAll('.action-bar button');
            const cards = document.querySelectorAll('.notification-card');
            
            // Update active button class
            buttons.forEach(button => {
                if (button.getAttribute('data-filter') === filterCategory) {
                    button.classList.add('active');
                } else {
                    button.classList.remove('active');
                }
            });

            // Filter the cards
            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterCategory === 'all' || cardCategory === filterCategory) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        }

        // Add event listeners to buttons
        document.addEventListener('DOMContentLoaded', () => {
            const buttons = document.querySelectorAll('.action-bar button');
            
            buttons.forEach(button => {
                button.addEventListener('click', (event) => {
                    const filter = event.target.getAttribute('data-filter');
                    filterNotifications(filter);
                });
            });

            // Initial load to ensure 'All Notifications' is active and showing everything
            filterNotifications('all');
        });