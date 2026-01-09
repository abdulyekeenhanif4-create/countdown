// Set the target date for the countdown (January 1, 2027)
const targetDate = new Date('January 1, 2027 00:00:00').getTime();

// Function to update the countdown
function updateCountdown() {
    // Get the current date and time
    const now = new Date().getTime();
    
    // Calculate the time remaining
    const timeRemaining = targetDate - now;
    
    // Calculate days, hours, minutes, and seconds
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    // Update the HTML elements with the calculated values
    document.getElementById('days').innerHTML = days.toString().padStart(2, '0');
    document.getElementById('hours').innerHTML = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerHTML = seconds.toString().padStart(2, '0');
    
    // If the countdown is finished, display a message
    if (timeRemaining < 0) {
        clearInterval(countdownInterval);
        document.querySelector('.countdown-container h1').innerHTML = 'Happy New Year!';
        document.querySelector('.countdown').style.display = 'none';
    }
}

// Update the countdown every second
const countdownInterval = setInterval(updateCountdown, 1000);

// Initial call to display the countdown immediately
updateCountdown();