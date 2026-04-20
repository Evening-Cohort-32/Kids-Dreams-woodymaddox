import { getChildren } from "./database.js";

const children = getChildren();

document.addEventListener("click", (clickEvent) => {
  const kidClicked = clickEvent.target;

  if (kidClicked.dataset.type === "child") {
    const name = kidClicked.dataset.name;
    const wish = kidClicked.dataset.wish;
    window.alert(`${name}'s wish is ${wish}`);
  }
});

export const Kids = () => {
  let html = "<ol>";

  for (const child of children) {
    html += `<li 
        data-id="${child.id}" data-name="${child.name}"
        data-type="child" 
        data-wish="${child.wish}">
        ${child.name}
        
        </li>`;
  }

  html += "</ol>";
  return html;
};
