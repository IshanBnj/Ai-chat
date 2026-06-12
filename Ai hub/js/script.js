document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.card');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        cards.forEach(card => {
            // Extract the chatbot name and the keywords hidden in the data-tags attribute
            const title = card.querySelector('h2').textContent.toLowerCase();
            const tags = card.getAttribute('data-tags');
            
            // Combine them for a comprehensive search check
            const searchableText = `${title} ${tags}`;

            if (searchableText.includes(searchTerm)) {
                card.style.display = 'flex';
                // Small animation reset for smooth filtering
                card.style.animation = 'fadeIn 0.4s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});