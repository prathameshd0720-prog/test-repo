
// Get HTML elements
const responseMessage = document.getElementById('responseMessage');

const helloButton = document.getElementById('helloButton');
const aboutButton = document.getElementById('aboutButton');
const timeButton = document.getElementById('timeButton');

// Function to display response
function showResponse(message) {
    responseMessage.textContent = message;
}

// Operation 1: Say Hello
helloButton.addEventListener('click', function () {
    showResponse(
        'Hello! 👋 Welcome to my first website. JavaScript is working!'
    );
});

// Operation 2: About This Website
aboutButton.addEventListener('click', function () {
    showResponse(
        'This is a simple website built using HTML, CSS and JavaScript. Firebase can be connected later!'
    );
});

// Operation 3: Show Current Time
timeButton.addEventListener('click', function () {
    const now = new Date();

    showResponse(
        'Current Date and Time: ' + now.toLocaleString()
    );
});
