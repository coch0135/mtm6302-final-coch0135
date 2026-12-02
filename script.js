// VARIABLES

// this array holds the birthday objects ("let" because the value will be replaced by local storage)
// let $birthdays = [
    // this variable will add data to it in function getBirthdays() and it will follow this structure
    // {
    // "name": "(user input)",
    // "birthday": "(user input)",
    // }, ...
// ]

// this is the key for where the birthday data is stored in local storage
// const $storageKey = "mtm6302-final-birthdays"

// this is the form object on the page
// const $form = document.getElementById("birthday-form")

// this is the parent element for the cards
// const $cardContainer = document.getElementById("card-container")

// ON START-UP
// call getBirthdays() to load birthdays from local storage (or empty)
// call displayCards() to show birthday cards

//EVENT LISTENERS - pg 6 of Application Plan

// FUNCTIONS

// adds a birthday object to the $birthdays array and then calls displayCards() and saveBirthdays(); run this function whenever the form is submitted
function addBirthday(event) {
    // pseudocode
    // 1. pull the form data from the event object
    // 2. push a new birthday object to the $birthdays array using the form data
    // 3. call saveBirthdays() to save the $birthdays array to local storage
    // 4. call displayCards() to update the display with the new birthday
}

// saves the $birthdays array to local storage
// I changed this from accepting $birthdays as a parameter because $birthdays is already a global array, so it doesn't need to be passed as a parameter. 
function saveBirthdays() {
    // pseudocode 
    // 1. save the $birthdays array converted to JSON to local storage under the key $storageKey
}

// new function from milestone 2 plan as I realized it would also need to pull information from local storage
function getBirthdays() {
    //pseudocode
    // 1. use an if/else statement to check if there's anything in local storage under the key $storageKey
        // 2. if true, use localStorage.getItem (with the $storageKey) to get the saved birthdays, parse the JSON into a normal object array, then save it to $birthdays
        //3. else, save an empty array to $birthdays
}

function displayCards() {
    // pseudocode goes here - reference monsters assignment
}

function removeBirthday(event) {
    //pseudocode goes here
}