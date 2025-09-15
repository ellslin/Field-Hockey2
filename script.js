const tabs = document.querySelectorAll('[data-tab-target]');
const tabcontents = document.querySelectorAll('.tab-content > div');



tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.tabTarget)
        tabcontents.forEach(tabContent => {
            tabContent.classList.remove('active')
        })
        tabs.forEach(tab => {
            tab.classList.remove('active')
        })
        tab.classList.add('active')
        target.classList.add('active')
    })
})

const openTeamBtn = document.getElementById('openTeam');
const closeBtn = document.getElementById('close');
const teamPopup = document.getElementById('team');

openTeamBtn.addEventListener('click', () => {
    teamPopup.classList.add('open');
});

closeBtn.addEventListener('click', () => {
    teamPopup.classList.remove('open');
});

// Close popup when clicking outside of it
teamPopup.addEventListener('click', (e) => {
    if (e.target === teamPopup) {
        teamPopup.classList.remove('open');
    }
});