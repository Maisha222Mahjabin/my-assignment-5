1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
   Ans:getElementById("id") → returns a single element with that specific id.
   getElementsByClassName("class") → returns a live HTMLCollection (array-like) of all elements with that class.
   querySelector("cssSelector") → returns the first matching element using any valid CSS selector.
   querySelectorAll("cssSelector") → returns a static NodeList of all matching elements using CSS selectors.
2. How do you **create and insert a new element into the DOM**?
   Ans:const newDiv = document.createElement("div");  
   newDiv.textContent = "Hello World";            
   document.body.appendChild(newDiv);             

3. What is **Event Bubbling** and how does it work?
   Ans:When an event is triggered on a child element, it bubbles up through its parent elements until it reaches the document.
   Example: Clicking a button → event bubbles to its parent div → then body → then document.
4. What is **Event Delegation** in JavaScript? Why is it useful?
   Ans:A technique where you attach a single event listener to a parent element to handle events on its child elements (using event bubbling).
     Useful because:Reduces memory usage (one listener instead of many).Works for dynamically added elements.
5. What is the difference between **preventDefault() and stopPropagation()** methods?
   Ans:preventDefault() → stops the default action (e.g., link navigation, form submit).
    stopPropagation() → stops the event from bubbling up (or capturing down) the DOM tree.
