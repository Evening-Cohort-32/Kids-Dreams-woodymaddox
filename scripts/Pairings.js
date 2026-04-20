import { getChildren, getCelebrities } from "./database.js";

const kids = getChildren(); // stores children array in kids
const celebrities = getCelebrities(); // stores celebrity array in celebrities

const findCelebrityMatch = (kidObject, celebrityArray) => {
  let celebrityMatch = ""; // initializes a empty variable to hold the matching celebrity

  for (const celebrity of celebrityArray) {
    // loops through every celebrity in the list
    if (celebrity.id === kidObject.celebrityId) {
      // checks to see if the celebrities id matches the celebrityID in the kids record
      celebrityMatch = celebrity; // if the match it saves the celebrity object
    }
  }

  return celebrityMatch; // Sends the match back to wherever its called
};

export const Pairings = () => {
  let html = "<ul>";
  //html = "<ul>";

  for (const kid of kids) {
    const kidsStar = findCelebrityMatch(kid, celebrities);
    html += `
            <li>
                ${kid.name} will be making memories with ${kidsStar.name}, a ${kidsStar.sport} star, by ${kid.wish}
            </li>
        `;
  }

  html += "</ul>";

  return html;
};
