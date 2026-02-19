// ========================================
// HTML & DOM MANIPULATION
// ========================================

// ELEMENT SELECTION - Different ways to select DOM elements

// 1. getElementById - Select by ID (returns single element)
const paragraph = document.getElementById('myParagraph');
console.log(paragraph); // <p id="myParagraph">...</p>

// 2. getElementsByClassName - Select by class (returns HTMLCollection)
const textElements = document.getElementsByClassName('text-content');
console.log(textElements); // HTMLCollection [p.text-content, p.text-content, ...]
console.log(textElements[0]); // First element with class 'text-content'

// 3. getElementsByTagName - Select by tag name (returns HTMLCollection)
const allParagraphs = document.getElementsByTagName('p');
console.log(allParagraphs); // All <p> elements

// 4. querySelector - Select first match using CSS selector (most versatile)
const firstTextElement = document.querySelector('.text-content');
console.log(firstTextElement); // First element with class 'text-content'

// 5. querySelectorAll - Select all matches using CSS selector (returns NodeList)
const allTextElements = document.querySelectorAll('.text-content');
console.log(allTextElements); // NodeList of all elements with class 'text-content'

// 6. Select by data attribute
const dataElement = document.querySelector('[data-info="custom"]');
console.log(dataElement); // Element with data-info="custom"

// READING & CHANGING CONTENT

// textContent - Get/set text only (no HTML)
const contentBox = document.getElementById('contentBox');
console.log(contentBox.textContent); // "Original Content"

// innerHTML - Get/set HTML content
console.log(contentBox.innerHTML); // "Original Content"

// innerText - Similar to textContent but respects CSS styling
console.log(contentBox.innerText);

// CHANGING STYLES

// Direct style property (inline styles)
const styleBox = document.getElementById('styleBox');
styleBox.style.backgroundColor = 'lightblue';
styleBox.style.padding = '20px';
styleBox.style.fontSize = '18px';

// Using cssText to set multiple styles
styleBox.style.cssText = 'background-color: lightgreen; padding: 25px; border-radius: 10px;';

// CLASS MANIPULATION

// Add class
styleBox.classList.add('highlight');

// Remove class
styleBox.classList.remove('highlight');

// Toggle class (add if not present, remove if present)
styleBox.classList.toggle('highlight');

// Check if class exists
if (styleBox.classList.contains('highlight')) {
  console.log('Element has highlight class');
}

// Replace class
styleBox.classList.replace('box', 'new-box-class');

// Create with innerHTML (easier for complex structures)
const newSection = document.createElement('section');
newSection.innerHTML = '<h3>New Section</h3><p>This is dynamically created</p>';

// INSERTING ELEMENTS

// appendChild - Add as last child
const list = document.getElementById('itemList');
const newItem = document.createElement('li');
newItem.textContent = 'New Item';
list.appendChild(newItem);

// insertBefore - Insert before a specific element
const firstItem = list.firstElementChild;
const insertedItem = document.createElement('li');
insertedItem.textContent = 'Inserted Before First';
list.insertBefore(insertedItem, firstItem);

// insertAdjacentHTML - Insert HTML at specific position
list.insertAdjacentHTML('beforeend', '<li>Added with insertAdjacentHTML</li>');
// Positions: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'

// REMOVING ELEMENTS

// remove() - Remove element from DOM
const elementToRemove = document.querySelector('#itemList li:last-child');
if (elementToRemove) {
  elementToRemove.remove();
}

// removeChild() - Remove specific child
const parentElement = document.getElementById('itemList');
const childToRemove = parentElement.lastElementChild;
if (childToRemove) {
  parentElement.removeChild(childToRemove);
}

// TRAVERSING THE DOM (Parent/Child/Sibling Navigation)

const parent = document.getElementById('parent');

// Parent navigation
console.log(parent.parentElement); // Parent element
console.log(parent.parentNode); // Parent node

// Child navigation
console.log(parent.children); // HTMLCollection of child elements
console.log(parent.childNodes); // NodeList of all child nodes (includes text nodes)
console.log(parent.firstElementChild); // First child element
console.log(parent.lastElementChild); // Last child element

// Sibling navigation
const secondChild = parent.children[1];
console.log(secondChild.nextElementSibling); // Next sibling element
console.log(secondChild.previousElementSibling); // Previous sibling element

// Closest() - Find nearest ancestor matching selector
const childElement = document.querySelector('.child');
const section = childElement.closest('.section');
console.log(section); // Nearest ancestor with class 'section'

// EVENT HANDLING

// addEventListener - Attach event handler
const clickBtn = document.getElementById('clickBtn');
clickBtn.addEventListener('click', function() {
  alert('Button clicked!');
});

// Event with arrow function
const doubleClickBtn = document.getElementById('doubleClickBtn');
doubleClickBtn.addEventListener('dblclick', () => {
  console.log('Double clicked!');
});

// Multiple event types
const hoverBtn = document.getElementById('hoverBtn');
hoverBtn.addEventListener('mouseenter', () => {
  hoverBtn.textContent = 'Mouse is over me!';
});
hoverBtn.addEventListener('mouseleave', () => {
  hoverBtn.textContent = 'Hover Over Me';
});

// Input events
const textInput = document.getElementById('textInput');
const inputDisplay = document.getElementById('inputDisplay');
textInput.addEventListener('input', (event) => {
  inputDisplay.textContent = 'You typed: ' + event.target.value;
});

// Event object properties
textInput.addEventListener('keydown', (event) => {
  console.log('Key pressed:', event.key);
  console.log('Key code:', event.keyCode);
  console.log('Ctrl key:', event.ctrlKey);
  console.log('Shift key:', event.shiftKey);
});

// EVENT DELEGATION - Attach event to parent, handle child events

// Instead of adding event to each list item, add to the list
document.getElementById('itemList').addEventListener('click', (event) => {
  if (event.target.tagName === 'LI') {
    event.target.style.backgroundColor = '#ffc107';
    console.log('Clicked item:', event.target.textContent);
  }
});

// BUTTON HANDLERS FOR EXAMPLES

// Change text button
document.getElementById('changeTextBtn').addEventListener('click', () => {
  contentBox.textContent = 'Text has been changed!';
});

// Change HTML button
document.getElementById('changeHTMLBtn').addEventListener('click', () => {
  contentBox.innerHTML = '<strong>HTML</strong> has been <em>changed</em>!';
});

// Change color button
document.getElementById('changeColorBtn').addEventListener('click', () => {
  const colors = ['lightblue', 'lightgreen', 'lightcoral', 'lightyellow', 'lightpink'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  styleBox.style.backgroundColor = randomColor;
});

// Change size button
document.getElementById('changeSizeBtn').addEventListener('click', () => {
  const currentSize = parseInt(window.getComputedStyle(styleBox).fontSize);
  styleBox.style.fontSize = (currentSize + 2) + 'px';
});

// Toggle class button
document.getElementById('toggleClassBtn').addEventListener('click', () => {
  styleBox.classList.toggle('highlight');
});

// Add item button
let itemCounter = 3;
document.getElementById('addItemBtn').addEventListener('click', () => {
  const newItem = document.createElement('li');
  newItem.textContent = `Item ${itemCounter++}`;
  list.appendChild(newItem);
});

// Remove item button
document.getElementById('removeItemBtn').addEventListener('click', () => {
  const lastItem = list.lastElementChild;
  if (lastItem) {
    lastItem.remove();
    itemCounter--;
  }
});

// Change image button
document.getElementById('changeImageBtn').addEventListener('click', () => {
  const sizes = [150, 200, 250, 300];
  const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
  myImage.src = `https://via.placeholder.com/${randomSize}`;
});

// Change link button
document.getElementById('changeLinkBtn').addEventListener('click', () => {
  myLink.href = 'https://github.com';
  myLink.textContent = 'Now links to GitHub!';
});

// Count children button
document.getElementById('countChildrenBtn').addEventListener('click', () => {
  const childCount = parent.children.length;
  alert(`Parent has ${childCount} children`);
});

// TIMING FUNCTIONS (for delayed DOM manipulation)

// setTimeout - Execute once after delay
setTimeout(() => {
  console.log('This runs after 2 seconds');
}, 2000);

// setInterval - Execute repeatedly at interval
let counter = 0;
const intervalId = setInterval(() => {
  counter++;
  console.log('Counter:', counter);
  if (counter >= 5) {
    clearInterval(intervalId); // Stop the interval
  }
}, 1000);

// WINDOW & DOCUMENT PROPERTIES

// Window size
console.log('Window width:', window.innerWidth);
console.log('Window height:', window.innerHeight);

// Document properties
console.log('Document title:', document.title);
console.log('Document URL:', document.URL);
console.log('Document domain:', document.domain);

// Scroll position
window.addEventListener('scroll', () => {
  console.log('Scroll Y:', window.scrollY);
  console.log('Scroll X:', window.scrollX);
});

// LOCAL STORAGE (persist data in browser)

// Set item
localStorage.setItem('username', 'JohnDoe');
localStorage.setItem('theme', 'dark');

// Get item
const username = localStorage.getItem('username');
console.log('Username from storage:', username);

// Remove item
localStorage.removeItem('theme');

// Clear all
// localStorage.clear();

// Store objects (must stringify)
const userToStore = { name: 'Alice', age: 30 };
localStorage.setItem('user', JSON.stringify(userToStore));

// Retrieve objects (must parse)
const storedUser = JSON.parse(localStorage.getItem('user'));
console.log('Stored user:', storedUser);

// SESSION STORAGE (similar to localStorage but cleared when tab closes)
sessionStorage.setItem('sessionData', 'This persists only for this session');

// USEFUL DOM MANIPULATION PATTERNS

// Toggle visibility
function toggleVisibility(elementId) {
  const element = document.getElementById(elementId);
  if (element.style.display === 'none') {
    element.style.display = 'block';
  } else {
    element.style.display = 'none';
  }
}

// Smooth scroll to element
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  element.scrollIntoView({ behavior: 'smooth' });
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= window.innerHeight &&
    rect.right <= window.innerWidth
  );
}

// Get all form values as object
function getFormData(formId) {
  const form = document.getElementById(formId);
  const formData = new FormData(form);
  const data = {};
  for (let [key, value] of formData.entries()) {
    data[key] = value;
  }
  return data;
}

// SUMMARY OF KEY DOM METHODS:
// Selection: getElementById, querySelector, querySelectorAll
// Content: textContent, innerHTML, innerText
// Styles: style property, classList (add, remove, toggle, contains)
// Attributes: getAttribute, setAttribute, removeAttribute
// Creation: createElement, appendChild, insertBefore
// Removal: remove(), removeChild()
// Events: addEventListener, removeEventListener
// Traversal: parentElement, children, nextElementSibling, closest()

