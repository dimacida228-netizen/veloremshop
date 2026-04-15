function showPage(pageId) {
    // Скрываем все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Показываем ту, на которую кликнули
    document.getElementById(pageId + '-page').classList.add('active');
    
    // Скроллим в начало страницы
    window.scrollTo(0, 0);
}