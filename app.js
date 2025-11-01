document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content-container');

    fetch('content.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            contentContainer.innerHTML = ''; // Clear existing content

            // ** THE FIX IS HERE **
            // We need to access the array of articles inside the nested structure.
            const articles = data[0].data;

            articles.forEach(article => {
                const articleElement = document.createElement('div');
                articleElement.className = 'article';

                // Check if tags exist and are not null before trying to split them
                const tagsHTML = article.tags 
                    ? article.tags.split(',').map(tag => `<span>${tag.trim()}</span>`).join(' ')
                    : ''; // If tags are null, just show nothing.

                articleElement.innerHTML = `
                    <h2><a href="${article.url}" target="_blank">${article.title}</a></h2>
                    <p>${article.summary}</p>
                    <div class="tags">
                        ${tagsHTML}
                    </div>
                `;
                contentContainer.appendChild(articleElement);
            });
        })
        .catch(error => {
            console.error('Error fetching content:', error);
            contentContainer.innerHTML = '<p>Could not load content. Make sure content.json is not empty and is formatted correctly.</p>';
        });
});