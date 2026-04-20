# Events and Debugging Assessment

Time to assess how well you have learned to use the debugging tools in Chrome Dev Tools, and writing click event listeners. This application is to show kids with illnesses and the memories the would like to make. Celebrities sign up to help kids make memories.

> 🧨 Make sure you answer the vocabulary and understanding questions at the end of this document before notifying your coaches that you are done with the project

## Event Listeners to Create

1. When the kid name is clicked, it should display their wish.
1. When the celebrity name is clicked, it should display their sport.
1. The pairings list should should contain the pairing in the following format.
   ```html
   {child name} will be making memories with {celebrity name}, a {celebrity
   sport} star, by {child wish}
   ```

Below is an animation showing how the application should look when complete and how the event listeners should work.

<img src="./images/debugging-events-assessment.gif" width="700px">

## Setup

Your instruction team will provide a link for you to create your assessment repository. Once your repo is created, clone it to your machine.

1. Make sure you are in your `workspace` directory.
1. `git clone {github repo SSH string}`.
1. `cd` into the directory it creates.
1. `code .` to open the project code.
1. Use the `serve` command to start the web server.
1. Open the URL provided in Chrome.

Make sure your Developer Tools are open at all times while working on this project. Use the messages provided in the Console to determine what code needs to be fixed or implemented, and use breakpoints in the Sources tab to step through your code as you debug.

## Vocabulary and Understanding

Before you click the "Complete Assessment" button on the Learning Platform, add your answers below each question and make a commit.

1. When a child is clicked on in the browser, which module contains the code that will execute on that event happening? Can you explain the algorithm of that logic?
   Your answer here
   > Kids.js contains an eventlistener to handle clicking on the kids.
   > The event listener is set up to listen for a click on an element with the dataset "child". When it happens it executes the code in the brackets which in this case is an alert message.
2. In the **Pairings** module, why must the `findCelebrityMatch()` function be invoked inside the `for..of` loop that iterates the kids array?

   > A single loop can only move through one list at time. The kids and celebs arent lined up in the same order so you have to scan to find them. Every kid needs a fresh scan of the celebrity list. The outer loop goes through the kids one at a time. The inner loop goes through all celebrities looking for the match with that kid. So its saying heres the next kid that needs a match then the second loop scans and pairs it.

3. In the **CelebrityList** module, can you describe how the name of the sport that the celebrity plays can be displayed in the window alert text?

   Your answer here

   > By targeting the data-sport state thats assigned to the celebrity sport

4. Can you describe, in detail, the algorithm that is in the `main` module?

   Your answer here

   > Functions - Pairings , Celebrities , and kids are imported at the top of the page.

   > mainContainer- The DOM is targeted by looking for an element with the ID "container"

   > applicationHTML - An HTML String is created with the overall HTML layout. Inside the layout the functions are called which display their own HTML inside the layout.

   > mainContainer.innerHTML = applicationHTML - renders the code on the screen
