# JavaScript Basics - DOM Manipulation & Core Concepts

A comprehensive learning project covering HTML & DOM manipulation, CSS styling, and core JavaScript concepts including hoisting, closures, prototypes, async/await, and array methods.

---

## 📁 Project Files Overview

### 1. **index.html**
The main HTML file that structures the webpage and provides interactive elements.

#### Key Components:
- **Document Structure**: Uses semantic HTML5 with `<!DOCTYPE html>`, `<html>`, `<head>`, and `<body>` tags
- **Meta Tags**: Includes character encoding (UTF-8) and viewport settings for responsive design
- **Stylesheets**: Links to `styles.css` for styling
- **Content Sections**:
  - **Element Selection Section**: Demonstrates different ways to target DOM elements
    - Elements with ID (`id="myParagraph"`)
    - Elements with classes (`class="text-content"`)
    - Elements with data attributes (`data-info="custom"`)
  - **Event Handling Section**: Interactive buttons and input fields
    - Click button (`id="clickBtn"`)
    - Double-click button (`id="doubleClickBtn"`)
    - Text input with display (`id="textInput"`, `id="inputDisplay"`)
    - Hover button (`id="hoverBtn"`)
  - **Content Manipulation Section**: Div for changing text and HTML
    - Content box (`id="contentBox"`)
    - Buttons to change text and HTML content
  - **Style Manipulation Section**: Box for applying dynamic styles
    - Style box with base class (`id="styleBox"`, `class="box"`)
    - Buttons to change colors, sizes, and toggle classes
  - **Element Creation & Removal Section**: List for adding/removing items
    - Unordered list (`id="itemList"`) with initial items
    - Buttons to add and remove list items
  - **Parent/Child Navigation Section**: Parent div with children
    - Parent container (`id="parent"`) with multiple child divs
    - Button to count children

#### Links:
- Links to `script.js` at the end of the body (loads after HTML is parsed)

---

### 2. **styles.css**
Provides all styling for the webpage using CSS3 features.

#### Key Styling Rules:

**Universal & Body Styles:**
- `*` selector: Resets default margin, padding, and sets `box-sizing: border-box` for consistent sizing
- `body`: Sets font family (Arial), line height (1.6), padding, and light gray background (#f4f4f4)

**Container & Layout:**
- `.container`: Max-width of 800px, centered with `margin: 0 auto`, white background, padding, rounded corners, and box shadow for depth
- `h1`: Dark gray color (#333), centered, with margin-bottom spacing
- `.section`: Grouped sections with light gray background (#f9f9f9), padding, rounded corners, and bottom margins

**Typography:**
- `h2`: Medium gray color (#555), larger font size (1.3em), margin spacing

**Interactive Elements:**
- `button`: Blue background (#007bff), white text, padding, rounded corners, pointer cursor
  - `:hover` state: Darker blue (#0056b3) for visual feedback
- `input[type="text"]`, `input[type="email"]`: Styled with border, padding, border-radius, and 200px width

**Component Styles:**
- `.box`: Gray background (#e9ecef), border, padding, rounded corners (used as base for style manipulation)
- `.highlight`: Yellow background with orange border and bold text (applied dynamically via JavaScript)
- `ul` & `li`: List styling with padding, light background, and rounded corners
- `img`: Responsive images with `max-width: 100%`, rounded corners, and margins
- `a`: Blue links (#007bff) without underline, display block, with hover underline effect
- `.child`: Light blue background (#d1ecf1), padding, margins, rounded corners

**Special States:**
- `#contentBox`, `#styleBox`: Set minimum height (50px) for consistent appearance
- `#formOutput`: Hidden by default, shown with `.show` class using display toggle

---

### 3. **script.js**
Contains all DOM manipulation logic and interactive functionality.

#### Major Sections:

**Element Selection (Lines 1-43):**
- `getElementById()` - Selects single element by ID
- `getElementsByClassName()` - Selects multiple elements by class (returns HTMLCollection)
- `getElementsByTagName()` - Selects elements by tag name
- `querySelector()` - Selects first match using CSS selector
- `querySelectorAll()` - Selects all matches using CSS selector (returns NodeList)
- Selecting elements by data attributes

**Content Manipulation (Lines 45-67):**
- `textContent` - Gets/sets plain text without HTML
- `innerHTML` - Gets/sets HTML content
- `innerText` - Similar to textContent but respects CSS styling

**Style Manipulation (Lines 69-90):**
- Direct style modification via `element.style.property`
- `cssText` for setting multiple styles at once
- Dynamic color and size changes

**Class Manipulation (Lines 92-115):**
- `classList.add()` - Adds a CSS class
- `classList.remove()` - Removes a CSS class
- `classList.toggle()` - Adds class if not present, removes if present
- `classList.contains()` - Checks if class exists
- `classList.replace()` - Replaces one class with another

**Creating & Inserting Elements (Lines 117-142):**
- `createElement()` - Creates new DOM element
- `appendChild()` - Adds element as last child
- `insertBefore()` - Inserts element before a specific child
- `insertAdjacentHTML()` - Inserts HTML at specific positions (beforebegin, afterbegin, beforeend, afterend)

**Removing Elements (Lines 144-161):**
- `remove()` - Removes element from DOM
- `removeChild()` - Removes specific child element

**DOM Traversal (Lines 163-190):**
- Parent navigation: `parentElement`, `parentNode`
- Child navigation: `children`, `childNodes`, `firstElementChild`, `lastElementChild`
- Sibling navigation: `nextElementSibling`, `previousElementSibling`
- `closest()` - Finds nearest ancestor matching a selector

**Event Handling (Lines 192-236):**
- `addEventListener()` - Attaches event listeners to elements
- Common events: `click`, `dblclick`, `mouseenter`, `mouseleave`, `input`, `keydown`
- Event object properties: `event.key`, `event.keyCode`, `event.ctrlKey`, `event.shiftKey`
- Event delegation: Adding single listener to parent element to handle child events

**Button Handlers (Lines 238-323):**
- Change text content dynamically
- Change HTML content dynamically
- Apply random colors from array
- Increment font size
- Toggle highlight class on/off
- Add/remove list items with counter
- Change image sizes
- Update link URLs and text
- Count parent's children

**Timing Functions (Lines 325-339):**
- `setTimeout()` - Executes code once after specified delay
- `setInterval()` - Executes code repeatedly at specified interval
- `clearInterval()` - Stops an interval

**Window & Document Properties (Lines 341-357):**
- `window.innerWidth`, `window.innerHeight` - Gets viewport dimensions
- `document.title`, `document.URL`, `document.domain` - Gets document info
- Scroll event listeners for tracking scroll position

**Local & Session Storage (Lines 359-387):**
- `localStorage.setItem()` - Stores data persistently
- `localStorage.getItem()` - Retrieves stored data
- `localStorage.removeItem()` - Removes specific item
- `localStorage.clear()` - Clears all stored data
- JSON stringification for storing objects
- `sessionStorage` - Similar to localStorage but clears when tab closes

**Utility Functions (Lines 389-429):**
- `toggleVisibility()` - Shows/hides elements by toggling display property
- `scrollToElement()` - Smooth scrolls to element with `scrollIntoView()`
- `isInViewport()` - Checks if element is visible in current viewport
- `getFormData()` - Extracts form values into object using FormData API

---

### 4. **index.js**
Contains advanced JavaScript concepts and array manipulation methods.

#### Core JavaScript Concepts:

**1. Hoisting (Lines 1-11):**
- Variables declared with `var` are hoisted to top and initialized as `undefined`
- Functions are fully hoisted and can be called before declaration
- Demonstrates why function declarations work before they're defined

**2. Closures (Lines 13-18):**
- Inner functions have access to outer function's variables
- Creates a "closure" that remembers the outer scope
- Example: `add5` function remembers the value 5

**3. Prototype-Based Inheritance (Lines 20-28):**
- Functions used as constructors with `new` keyword
- Adding methods to `prototype` for inheritance
- Unlike class-based inheritance in Java/Python

**4. THIS Binding (Lines 30-57):**
- Context of `this` depends on how function is called
- Regular functions in setTimeout have different context
- Arrow functions preserve `this` from surrounding scope
- Object methods have `this` bound to the object

**5. Callback Functions (Lines 59-65):**
- Functions passed as arguments to other functions
- Used for handling asynchronous operations
- Called after an operation is complete

**6. Promises (Lines 67-82):**
- Objects representing eventual completion or failure
- `.then()` handles success, `.catch()` handles errors
- Better alternative to callback hell

**7. Async/Await (Lines 84-97):**
- Syntactic sugar on top of Promises
- `async` keyword makes function return a Promise
- `await` pauses execution until Promise resolves
- `try/catch` for error handling

**8. Destructuring (Lines 99-114):**
- **Object destructuring**: Extract properties into variables
- **Array destructuring**: Extract array elements into variables
- Cleaner syntax for accessing specific values

**9. Spread Operator (Lines 116-125):**
- `...` expands iterables (arrays, objects, strings)
- Used to copy arrays and merge objects
- Example: `[...arr1, 4, 5]` creates new array with additional elements

**10. Template Literals (Lines 127-133):**
- Backtick syntax for string interpolation
- `${expression}` for embedding variables/expressions
- Supports multi-line strings

**11. Arrow Functions (Lines 135-141):**
- Concise syntax for function expressions
- `=>` replaces `function` keyword
- Implicit return for single-line functions
- Different `this` binding than regular functions

**12. Higher-Order Functions (Lines 143-151):**
- Functions that take or return other functions
- Array methods like `map()`, `filter()`, `reduce()`
- Functional programming paradigm

**13. Optional Chaining (Lines 153-160):**
- `?.` safely accesses nested properties
- Returns `undefined` instead of error if property doesn't exist
- Prevents errors when accessing deeply nested objects

**14. Nullish Coalescing (Lines 162-169):**
- `??` provides default for `null` or `undefined`
- Different from `||` which treats falsy values as needing default
- `0`, `false`, `""` are NOT nullish

**15. Dynamic Typing (Lines 171-176):**
- Variables can change types at runtime
- Not type-safe like Java/TypeScript
- Can lead to unexpected behavior without care

**16. Truthy/Falsy Values (Lines 178-183):**
- In boolean contexts, non-boolean values evaluate as truthy/falsy
- Falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`
- Truthy: Everything else

**17. Type Coercion (Lines 185-191):**
- Automatic type conversion in operations
- `"5" + 3` concatenates (string + number = string)
- `"5" - 3` converts to numbers (string - number = number)
- Can lead to unexpected results

**18. Event Handling (Lines 193-196):**
- Browser interaction via event listeners
- Responds to user actions like clicks

**19. Scope (Lines 198-209):**
- `var`: Function scope
- `let` & `const`: Block scope
- Variables in one scope not accessible in another

**20. Object/Function Duality (Lines 211-215):**
- Functions are objects in JavaScript
- Can add properties to functions
- Demonstrates flexible nature of JavaScript

**21. Equality Operators (Lines 217-239):**
- `==` (loose): Performs type coercion, less reliable
- `===` (strict): No type coercion, must match exactly
- **Best practice**: Always use `===`

#### Array Iteration Methods (Lines 241-369):

**Traditional Methods:**
- **for loop**: Index-based, most control
- **while loop**: Condition-based iteration
- **do...while loop**: Executes at least once before checking

**Modern Methods:**
- **for...of**: Iterates over values cleanly
- **for...in**: Iterates over indices (better for objects)
- **forEach()**: Functional approach with callback

**Transformation Methods:**
- **map()**: Transforms array elements into new array
- **filter()**: Selects elements matching condition
- **reduce()**: Accumulates values into single result

**Search Methods:**
- **find()**: Gets first element matching condition
- **findIndex()**: Gets index of first matching element

**Test Methods:**
- **some()**: Returns true if ANY element passes test
- **every()**: Returns true if ALL elements pass test

---

## 📚 Glossary of Terms

| Abbreviation | Full Form | Definition |
|--------------|-----------|-----------|
| API | Application Programming Interface | Set of rules for software to communicate |
| ARIA | Accessible Rich Internet Applications | Standards for accessible web content |
| CSS | Cascading Style Sheets | Language for styling web pages |
| DOM | Document Object Model | Tree structure representing HTML elements |
| HTML | HyperText Markup Language | Standard markup language for web pages |
| HTTP | HyperText Transfer Protocol | Protocol for transferring web data |
| JS | JavaScript | Programming language for web browsers |
| JSON | JavaScript Object Notation | Text format for data interchange |
| MVC | Model-View-Controller | Software architectural pattern |
| AJAX | Asynchronous JavaScript and XML | Technique for asynchronous web requests |
| XHR | XMLHttpRequest | Browser API for HTTP requests |
| REST | Representational State Transfer | Web service architecture style |
| CRUD | Create, Read, Update, Delete | Basic data operations |
| CORS | Cross-Origin Resource Sharing | Mechanism allowing restricted resources |
| NPM | Node Package Manager | Package manager for JavaScript |
| ID | Identifier | Unique name for single element |
| CLASS | Classification | Name for group of similar elements |
| ATTR | Attribute | Additional property of HTML element |
| DOM | Document Object Model | Programming interface for HTML documents |
| BOM | Browser Object Model | Browser-specific APIs (window, document) |
| URL | Uniform Resource Locator | Web address/link |
| UTF-8 | 8-bit Unicode Transformation Format | Character encoding standard |
| HSL | Hue, Saturation, Lightness | Color model used in CSS |
| RGB | Red, Green, Blue | Color model used in CSS |
| HEX | Hexadecimal | Color format using 6 digits (#RRGGBB) |
| UI | User Interface | Visual elements users interact with |
| UX | User Experience | Overall experience using application |
| PNG | Portable Network Graphics | Image format supporting transparency |
| SVG | Scalable Vector Graphics | Format for vector graphics |
| JPEG | Joint Photographic Experts Group | Compressed image format |
| GIF | Graphics Interchange Format | Animated image format |
| MIME | Multipurpose Internet Mail Extensions | Standard for file type identification |
| CONST | Constant | Variable that cannot be reassigned |
| LET | Lexically Scoped Variable | Block-scoped variable (preferred over var) |
| VAR | Variable | Function-scoped variable (legacy) |
| NPX | Node Package Execute | Tool to run packages without installing |
| GIT | Global Information Tracker | Version control system |
| CLI | Command Line Interface | Text-based user interface |
| TCP | Transmission Control Protocol | Protocol for reliable data transmission |
| IP | Internet Protocol | Protocol for routing data on internet |
| DNS | Domain Name System | System translating domain names to IPs |
| SSH | Secure Shell | Secure remote access protocol |
| SSL/TLS | Secure Sockets Layer / Transport Layer Security | Encryption protocols for secure communication |

---

## 🚀 How to Use

1. Open `index.html` in a web browser
2. Interact with buttons and input fields to see DOM manipulation in action
3. Open browser console (F12) to see logged outputs
4. Review `script.js` for DOM manipulation techniques
5. Review `index.js` for JavaScript core concepts and array methods
6. Check `styles.css` for CSS styling examples

## 💡 Key Takeaways

- **DOM Manipulation**: Use modern methods like `querySelector()` and `addEventListener()`
- **Closures & Scope**: Understand variable scope to avoid bugs
- **Async Handling**: Use Promises and async/await instead of callbacks
- **Array Methods**: `map()`, `filter()`, `reduce()` are essential for functional programming
- **Strict Equality**: Always use `===` instead of `==`
- **Arrow Functions**: Preferred over regular functions due to cleaner syntax and `this` binding
#   j a v a s c r i p t - b a s i c s  
 