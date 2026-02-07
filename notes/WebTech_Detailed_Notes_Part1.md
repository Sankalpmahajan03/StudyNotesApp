# Detailed Web Concepts & Technologies Notes - Part 1 (Sessions 1-12)

This document covers the **Client-Side** portion of your syllabus, focusing on how the Web works, HTML/CSS, and JavaScript.

---

## Session 1: Architecture of Web

### 1. HTTP Protocols
**Detailed Explanation:**
*   **HTTP (HyperText Transfer Protocol):** Stateless. Client sends Request -> Server sends Response -> Connection Closed.
*   **HTTP 1.1:** Keep-Alive connections (Reuse TCP).
*   **HTTP 2.0:** Multiplexing (Multiple requests over ONE connection).
*   **Verbs:** `GET` (Read), `POST` (Create), `PUT` (Replace), `DELETE` (Remove).

**⚠️ Interview Trap:**
*   **Q:** Is `POST` more secure than `GET`?
*   **A:** **Slightly, but NOT for encryption.** `GET` params are in URL (Visible in history). `POST` params are in Body. Both are readable if not using HTTPS (SSL/TLS).

**📝 Assignment:**
*   **Inspect Network Traffic:** Open your Browser DevTools (F12) -> Network Tab. Refresh the page. Click on the first request (the HTML file). Inspect the **Request Headers** (User-Agent, Accept) and **Response Headers** (Content-Type, Status Code). Write down 3 headers you see.

---

## Sessions 2-4: HTML5 & CSS3

### 1. CSS Box Model
**Detailed Explanation:**
Every element is a box.
*   **Content:** The text/image.
*   **Padding:** Space between Content and Border. (Inside).
*   **Border:** The edge.
*   **Margin:** Space between Border and neighbors. (Outside).

**⚔️ CSS Challenge Set (Trap-Based):**
*   **Problem 1: Box Sizing**
    *   **Code:** `width: 100px; padding: 10px; border: 5px;`
    *   **The Trap:** Default `box-sizing: content-box`. Total width = 100 + 20 + 10 = **130px**. Breaks layout.
    *   **Fix:** `box-sizing: border-box`. Total width stays 100px.
*   **Problem 2: Vertical Margin Collapse**
    *   **Context:** Top Div has `margin-bottom: 20px`. Bottom Div has `margin-top: 30px`.
    *   **The Trap:** Distance is Not 50px. It is `max(20, 30)` = **30px**. Margins collapse.

**📝 Assignment:**
*   **Write HTML/CSS:** Create two `<div>` elements with `width: 200px` and `padding: 20px`. Set one to `box-sizing: content-box` (default) and the other to `border-box`. Set a background color and visually compare their sizes in the browser.

---

## Sessions 5-9: JavaScript (ES6+)

### 1. Scopes & Hoisting
**Detailed Explanation:**
*   `var`: Function Scoped. Hoisted (Initialized as undefined).
*   `let/const`: Block Scoped. Hoisted but **Temporal Dead Zone** (Crash if accessed before decl).

### 2. Closures
**Detailed Explanation:**
A function "remembers" the variables from its lexical scope, even when executed outside that scope.
*   *Use Case:* Data Privacy (Emulating private variables).

**⚠️ Interview Trap:**
*   **Q:** What is the value of `this`?
*   **A:** Depends on **how** the function is called.
    *   `obj.method()` -> `this` is `obj`.
    *   `func()` -> `this` is `window` (or `undefined` in strict mode).
    *   Arrow func `=>` -> `this` is inherited from parent scope.

**⚔️ JS Challenge Set (Trap-Based):**
*   **Problem 1: Loop Closure**
    *   **Code:** `for(var i=0; i<3; i++) setTimeout(()=>console.log(i), 100);`
    *   **The Trap:** `var` is shared. Loop finishes reaching 3. Timeout runs. Prints `3 3 3`.
    *   **Fix:** Use `let i=0` (Block scope creates new `i` each iteration).
*   **Problem 2: Loose Equality**
    *   **Code:** `[] == ![]`
    *   **The Trap:** Type Coercion hell. `![]` is `false`. `[]` becomes `""`. `"" == false` is `true`.
    *   **Fix:** Always use `===` (Strict Equality).

**📝 Assignment:**
*   **Write a JS Closure:** Create a function `createCounter()` that returns an object with `increment()` and `getValue()` methods. The count variable should be private (inaccessible from outside).
    ```javascript
    const counter = createCounter();
    counter.increment();
    console.log(counter.getValue()); // 1
    console.log(counter.count); // undefined
    ```

---

## Sessions 10-12: JSON & AJAX

### 1. JSON (JavaScript Object Notation)
**Detailed Explanation:**
*   Text format derived from JS Objects. Keys MUST be quoted `"key": "value"`.
*   `JSON.parse()`: String -> Object.
*   `JSON.stringify()`: Object -> String.

### 2. AJAX & Promises
**Detailed Explanation:**
*   **Callback Hell:** Nested callbacks `do(a, ()=>do(b, ()=>...))`.
*   **Promises:** `.then().catch()`. Flatter structure. States: Pending, Fulfilled, Rejected.
*   **Axios:** Library that returns Promises automatically.

**⚔️ Async Challenge Set (Trap-Based):**
*   **Problem 1: Async is Non-Blocking**
    *   **Code:** `var data; axios.get(url).then(res => data = res); console.log(data);`
    *   **The Trap:** `console.log` runs *before* the server responds. `data` is undefined.
    *   **Fix:** Put log inside `.then()` or use `async/await`.

**📝 Assignment:**
*   **Write an Async Script:** Use `fetch` (or `axios`) to get data from `https://jsonplaceholder.typicode.com/todos/1`. Log the Title of the specific todo item to the console. Handle any errors using `.catch()`.

---
*(End of Part 1)*
