document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    
    hamburger.addEventListener('click', () => {
        alert('Mobile menu clicked! In a full implementation, this would open a side navigation panel.');
    });
});
