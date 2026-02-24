# Web Development Project 3 - *Pharmacology Flashcards*

Submitted by: **Brianna Chung Z23744895**

This web app: **Pharmacology Flashcards is a study app for reviewing drug classes, mechanisms, and clinical uses. It presents one question at a time; users type an answer before revealing the correct one.
Core features
Cards: Each card shows a question (with an optional image). Users enter a guess in a labeled input and click Submit (or press Enter). The app shows Correct or Incorrect, then the card can be flipped to reveal the full answer.
Navigation: Back and Next move through the deck in order. Buttons are disabled on the first and last card (no wrap). A counter shows position (e.g. 3 / 11).
Shuffle: A Shuffle button randomizes the order of the remaining cards. Order stays fixed until the user shuffles again.
Answer matching: Answers are checked in a lenient way: case and punctuation are ignored, and partial matches (e.g. key terms or a portion of the answer) can count as correct.
Streaks: The header shows Current streak (resets on a wrong answer) and Longest streak (best run of correct answers).
Mastered cards: I’ve mastered this marks the current card as mastered. Mastered cards are removed from the deck and listed in a Mastered section. When every card is mastered, the app shows an “All cards mastered!” message and the full mastered list.
Design
Single set, “Pharmacology Essentials,” with multiple categories (e.g. Antihypertensives, Diabetes, Antibiotics). Cards can show category, subject, and difficulty.
Background uses the “Pharmacology Flashcards” image; the guess input uses a dark style so it’s readable on the background.
Overall, it’s a flashcard app with guess-before-reveal, lenient grading, shuffle, streak tracking, and a “mastered” list for pharmacology review.**

Time spent: **2** hours spent in total

## Required Features

The following **required** functionality is completed:

- [X] **The user can enter their guess into an input box *before* seeing the flipside of the card**
  - Application features a clearly labeled input box with a submit button where users can type in a guess
  - Clicking on the submit button with an **incorrect** answer shows visual feedback that it is wrong 
  -  Clicking on the submit button with a **correct** answer shows visual feedback that it is correct
- [X] **The user can navigate through an ordered list of cardss**
  - A forward/next button displayed on the card navigates to the next card in a set sequence when clicked
  - A previous/back button displayed on the card returns to the previous card in the set sequence when clicked
  - Both the next and back buttons should have some visual indication that the user is at the beginning or end of the list (for example, graying out and no longer being available to click), not allowing for wrap-around navigation

The following **optional** features are implemented:


- [X] Users can use a shuffle button to randomize the order of the cards
  - Cards should remain in the same sequence (**NOT** randomized) unless the shuffle button is clicked 
  - Cards should change to a random sequence once the shuffle button is clicked
- [X] A user’s answer may be counted as correct even when it is slightly different from the target answer
  - Answers are considered correct even if they only partially match the answer on the card 
  - Examples: ignoring uppercase/lowercase discrepancies, ignoring punctuation discrepancies, matching only for a particular part of the answer rather than the whole answer
- [X] A counter displays the user’s current and longest streak of correct responses
  - The current counter increments when a user guesses an answer correctly
  - The current counter resets to 0 when a user guesses an answer incorrectly
  - A separate counter tracks the longest streak, updating if the value of the current streak counter exceeds the value of the longest streak counter 
- [X] A user can mark a card that they have mastered and have it removed from the pool of displayed cards
  - The user can mark a card to indicate that it has been mastered
  - Mastered cards are removed from the pool of displayed cards and added to a list of mastered cards


The following **additional** features are implemented:

* [ ] List anything else that you added to improve the site's functionality!

## Video Walkthrough

**Screenshot 1:**



![Scrrenshot 1](Scrrenshot1.gif)


**Screenshot 2:**



![Screenshot 2](Screenshot2.gif)

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  

[Kap](https://getkap.co/) for macOS

## Notes

I had trouble using the same project from Project 2. I was having issues getting the localhost to connect and getting all my changes/commits in the same branch for Project 3. To fix that, I cloned the Project 3 repo and then created a new React project. I then opened the duplicated file for Project 2 and ran the new project command in the VS Code terminal. 

## License

    Copyright [2026] [Brianna Chung

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.