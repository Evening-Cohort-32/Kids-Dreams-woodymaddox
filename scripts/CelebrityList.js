import { getCelebrities } from "./database.js";

const celebrities = getCelebrities();

document.addEventListener("click", (clickEvent) => {
  const celebrityClicked = clickEvent.target;

  if (celebrityClicked.dataset.type === "celebrity") {
    const name = celebrityClicked.dataset.name;
    const sport = celebrityClicked.dataset.sport;
    window.alert(`${name} plays ${sport}`);
  }
});

export const Celebrities = () => {
  let html = "<ol>";

  for (const celebrity of celebrities) {
    html += `<li 
                    data-id="${celebrity.id}" data-name="${celebrity.name}"
                    data-type="celebrity"
                    data-sport="${celebrity.sport}"
                    id="star--${celebrity.id}">
                    ${celebrity.name}
                </li>`;
  }

  html += "</ol>";
  return html;
};
