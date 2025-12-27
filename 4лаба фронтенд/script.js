document.addEventListener('DOMContentLoaded', () => {
    fetch('https://jsonplaceholder.typicode.com/comments')
        .then(response => response.json())
        .then(posts => {
            const list = document.getElementById('users-list');
            posts.slice(0, 12).forEach((post, index) => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <h3>${post.name}</h3>
                    <p>${post.email}</p>
                `;
                list.appendChild(li);
            });
        })
        .catch(error => console.error('Ошибка загрузки:', error));
});