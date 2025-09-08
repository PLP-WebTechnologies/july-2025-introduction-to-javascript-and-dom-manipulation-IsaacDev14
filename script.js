// script.js

document.addEventListener('DOMContentLoaded', () => {

    // Function to check voting eligibility based on age input.
    window.checkEligibility = function() {
        const age = document.getElementById('ageInput').value;
        const resultElement = document.getElementById('eligibilityResult');

        if (age === "" || isNaN(age)) {
            resultElement.textContent = "Please enter a valid age.";
            resultElement.style.color = "orange";
            return;
        }

        if (age >= 18) {
            resultElement.textContent = "You are eligible to vote.";
            resultElement.style.color = "green";
        } else {
            resultElement.textContent = "You are not yet eligible to vote.";
            resultElement.style.color = "red";
        }
    };

    // Displays a personalized greeting to the user.
    window.displayGreeting = function() {
        const userName = prompt("What is your name?");
        const greetingElement = document.getElementById('greetingMessage');
        
        if (userName) {
            greetingElement.textContent = `Hello, ${userName}!`;
        } else {
            greetingElement.textContent = "Hello there!";
        }
    };

    // Calculates and returns the sum of two numbers.
    function calculateSum(num1, num2) {
        return num1 + num2;
    }
    document.getElementById('sumResult').textContent = calculateSum(10, 5);



    // Generates a list of fruits using a for loop.
    const fruits = ["Apple", "Banana", "Orange", "Grapes", "Mango"];
    const fruitList = document.getElementById('fruitList');
    for (let i = 0; i < fruits.length; i++) {
        const listItem = document.createElement('li');
        listItem.textContent = fruits[i];
        fruitList.appendChild(listItem);
    }

    // Displays a simple countdown using a while loop.
    let count = 5;
    const countdownDisplay = document.getElementById('countdownDisplay');
    while (count > 0) {
        countdownDisplay.textContent += `${count}... `;
        count--;
    }
    countdownDisplay.textContent += "Blastoff!";



    // Selects elements for DOM interaction.
    const dynamicText = document.getElementById('dynamicText');
    const changeTextBtn = document.getElementById('changeTextBtn');

    // Adds a click event listener to change text and style.
    changeTextBtn.addEventListener('click', () => {
        dynamicText.textContent = "Text and style have been updated!";
        dynamicText.style.color = "blue";
        dynamicText.style.fontWeight = "bold";
    });

});