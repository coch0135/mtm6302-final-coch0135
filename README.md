# mtm6302-final-coch0135
BIRTHDAY REMINDER APP 
developed by K. Francis Cochran


PURPOSE: 
to remind users of upcoming birthdays they have saved

FEATURES: 
add a birthday; display saved birthdays; remove a saved birthday; save birthday information when the user refreshes the page

PUBLISHED URL: https://coch0135.github.io/mtm6302-final-coch0135/

SETUP AND USAGE INSTRUCTIONS: 
a first-time user will open the app and begin adding birthdays; on start-up the app calls getBirthdays() to load birthdays from local storage and displayCards() to show birthday cards 

DATA SOURCES: 
name and birthday information is user input form response

LOCAL STORAGE BEHAVIOR: 
local storage saves user input form response

CREDITS: 
I worked with Taro (IMD peer tutor) throughout this project. 
I did not use AI.

KNOWN LIMITATIONS: 
no notifications or syncing with calendar apps


TECHNICAL SUMMARY 

Variables: script.js; 
$birthdays array holds the birthday objects;
$storageKey is the key for where birthday data is stored in local storage
$newBirthday holds user input form data and assigns a unique id to each form

Objects: script.js; 
$form is the form object on the page where users input data;
$gallery is the parent element for the cards

Functions: script.js;
getBirthdays() loads birthdays from local storage;
displayCards() creates html cards for each birthday object in the array and adds it to $gallery;
addBirthday(event) adds a birthday object to the $birthdays array and then calls displayCards() and saveBirthdays() whenever the form is submitted;
saveBirthdays() saves the $birthdays array to local storage;
removeBirthdays() removes a birthday object from the $birthdays array using the dataset id from the click event when a user clicks a remove button, then calls saveBirthdays() and displayCards() to update the display and storage

Logic: script.js;
if a user has no saved birthdays, an empty gallery displays with a message prompting them to add a birthday;
if a user attempts to submit the form without entering a name or date, an error message will display prompting them to complete required form fields;
if a user submits similar or identical form responses, each form response will generate its own card;
if a user refreshes the page, the form will reset and the birthday card gallery will not change

Updating the DOM: script.js;
if a user enters a name and date and submits the form, a new birthday card with the form data will display in the gallery;
if a user clicks a remove button in the card gallery, that birthday card will no longer display in the card gallery;

DOM Events: script.js;
submit event listener on form;
click event listener on remove buttons in the card gallery

Local Storage: script.js;
saves user input form response in $storageKey

REFLECTION:
As a client, I enjoyed writing the brief because it was fun to imagine what I wanted for a cat cafe. I was never contacted by the developer who received my brief; if I had been, I would have narrowed the scope of their project significantly since the brief I wrote was a much larger task than the brief I received.

As a developer, I was fortunate to have a relatively straightforward task and a responsive client. I asked for clarification and feedback with each milestone and received confirmation that the project was on track. I was unpleasantly surprised when the client's final feedback was to ask about "edit a birthday," a feature they thought was main and I thought was optional, so I went back through the paper trail to identify the misunderstanding and proposed a mutually beneficial solution. 


CLIENT COMMUNICATION: 
21 Nov 2026 - introduced myself to client, confirmed scope, asked about optional feature display
26 Nov 2026 - client confirmed optional feature display, prioritized main required features
03 Dec 2026 - sent progress update and prototype to client for review
04 Dec 2026 - client approved prototype
11 Dec 2026 - sent completed app to client for testing
12 Dec 2026 - client responded that everything looked good except the absence of the "edit a birthday" feature from original client brief
12 Dec 2026 - advised client that "edit a birthday" and "edit or remove a birthday" were both features in the original client brief and were redundant, resulting in "remove a birthday" being developed and "edit a birthday" being delegated as optional in the planning stages like "current and upcoming birthdays" and ultimately not developed; offered to design both optional features for an additional but discounted rate

DECISIONS:
in mobile, birthday cards display in one column instead of two as a best practice, in tablet the cards display in two columns, and the desktop display matches the wide-screen wireframes; 
the JavaScript plan now includes a getBirthdays() function to pull information from local storage; the saveBirthdays() function has been modified to no longer accept $birthdays as a parameter because $birthdays is already a global array; 
creating a unique id for each birthday object so that people can have identical names and birthdays but still be able to filter


TESTING

if a user has no saved birthdays, an empty gallery displays with a message prompting them to add a birthday: SUCCESS, the saved birthdays gallery displays the prompt "please add a birthday to display a birthday card"

if a user attempts to submit the form without entering a name or date, an error message will display prompting them to complete required form fields: SUCCESS, the empty field displays the prompt "please fill out this field"

if a user enters a name and date and submits the form, a new birthday card with the form data will display in the gallery: SUCCESS, a new card with the form data displayed in the gallery

if a user submits similar or identical form responses, each form response will generate its own card: SUCCESS, identical cards appeared with each click of the submit button

if a user refreshes the page, their birthday card display will remain and the form clears: SUCCESS, birthday cards remained and form cleared

if a user clicks a remove button in the card gallery, that birthday card will no longer display in the card gallery: SUCCESS, the card no longer displayed and the gallery layout adjusted

PROJECT MILESTONES

M1 CLIENT BRIEF: docs\birthday-reminder-client-brief.pdf

M2 WIREFRAMES: docs\birthday-reminder-wireframes.pdf

M2 PLAN: docs\Milestone-2-Application-Plan-and-Architecture.pdf

M3 WORKING SITE URL: https://coch0135.github.io/mtm6302-final-coch0135/

M3 PROGRESS NOTE: docs\Milestone-3-Progress-Note.pdf