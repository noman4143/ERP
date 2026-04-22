function showTab(tabId) {
    // Hide all tab contents
    let tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.classList.remove('active-tab');
    });

    // Remove the 'active' class from all sidebar links
    let links = document.querySelectorAll('.sidebar ul li');
    links.forEach(link => {
        link.classList.remove('active');
    });

    // Show the clicked tab content and highlight the sidebar link
    document.getElementById(tabId).classList.add('active-tab');
    event.target.classList.add('active');
}