async function loadPartials() {
    try {
        // Загружаем header
        const headerResponse = await fetch('partials/header.html');
        const headerHTML = await headerResponse.text();
        document.body.insertAdjacentHTML('afterbegin', headerHTML);

        // Загружаем footer
        const footerResponse = await fetch('partials/footer.html');
        const footerHTML = await footerResponse.text();
        document.body.insertAdjacentHTML('beforeend', footerHTML);

        // Подсветка активной ссылки
        highlightActiveNav();

    } catch (error) {
        console.error('Ошибка при загрузке общих элементов:', error);
    }
}

function highlightActiveNav() {
    const currentPage = location.pathname.split('/').pop();
    const links = document.querySelectorAll('header nav a');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.textDecoration = 'underline';
        }
    });
}

document.addEventListener('DOMContentLoaded', loadPartials);
