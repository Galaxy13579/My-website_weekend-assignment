// Get the welcome message element
const welcomeMessageElement = document.getElementById('welcome-message');

// Prompt the user for their name when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const userName = prompt('What is your name?');
    welcomeMessageElement.textContent = `Welcome, ${userName}, to our Harry potter website!`;
});
        