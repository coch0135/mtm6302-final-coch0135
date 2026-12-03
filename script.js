// VARIABLES

// this array holds the birthday objects ("let" because the value will be replaced by local storage)
// noting a change from the application plan: creating a unique id for each birthday object so that people can have the same names or birthdays and still be able to filter
// let $birthdays = [
    // this variable will add data to it in function getBirthdays() and it will follow this structure
    // {
    // Taro showed me crypto.randomUUID() which generates a unique ID for each birthday object
    // "id": crypto.randomUUID()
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

//EVENT LISTENERS
// $form event listener listening for a submit which calls the function addBirthday()
// $cardContainer event listener listening for a click which calls the function removeBirthday()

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

// creates html cards for each birthday object in the array and add it to the $cardContainer
function displayCards() {
    // pseudocode
    // 1. create an empty array called html that will hold the string card templates
    // 2. use a foreach loop to loop through the $birthdays array, which will: 
        // 3. push a template literal string to the html array of the html card for the birthday
    // 4. after the loop, set the innerHTML of $cardContainer to the HTML array joined together
}

// if the user clicked a remove button, this function removes a birthday object from the $birthdays array using the dataset id from the click event. then calls saveBirthdays() and displayCards() to update the display and storage
function removeBirthday(event) {
    //pseudocode
    // 1. an if statement that checks whether the clicked element is a remove button
        // 2. save the event.target.dataset.id to a variable called clickId 
        // 3. set the $birthdays array to = the $birthdays array with the filter method to filter out any birthday object with an id = clickId
        // 4. call saveBirthdays() to save the new version to local storage
        // 5. call displayCards() to update the display 
}