# Detailed Web Concepts & Technologies Notes - Part 2 (Sessions 13-28)

This document covers the **Server-Side** (Node.js) and **Single Page Application** (React) portion of your syllabus.

---

## Session 13-17: Node.js & Modules

### 1. Architecture
**Detailed Explanation:**
*   **Single-Threaded Event Loop:** Unlike Java (Thread-per-request), Node uses ONE thread.
*   **Non-Blocking I/O:** When you read a file, Node sends the task to the OS and continues working. When OS finishes, it triggers a **Callback**.
*   **V8 Engine:** Google's JS engine that compiles JS to machine code.

**⚠️ Interview Trap:**
*   **Q:** Is Node.js good for CPU-intensive tasks (like Video Encoding)?
*   **A:** **NO.** Because it is single-threaded, a heavy calculation blocks the EVERYTHING. Accessing the site would freeze for everyone. Node is best for **I/O intensive** tasks (Chat, API, Streaming).

### 2. Modules (CommonJS)
*   `module.exports = { functionName };` (Export).
*   `const myModule = require('./myModule');` (Import).
*   *Note:* React uses ES6 Modules (`export default`, `import`).

**⚔️ Node Challenge Set (Trap-Based):**
*   **Problem 1: Blocking the Event Loop**
    *   **Code:** `while(true) {}` inside a route.
    *   **The Trap:** The server hangs. No one can connect.
    *   **Fix:** Never do heavy loops on the main thread.
*   **Problem 2: Require Caching**
    *   **Code:** `require('./data.js')` twice.
    *   **The Trap:** Node runs the module code **ONCE**. Subsequent requires return the *cached* `exports` object. If the module has state, it is shared (Singleton).

**📝 Assignment:**
*   **Write a Node Script:** Create a file `math.js` that exports an `add(a,b)` function. Create `app.js` that imports it and prints `add(5, 10)`. Run it using `node app.js`.

---

## Session 18: Express.js

### 1. Middleware Pattern
**Detailed Explanation:**
Functions that have access to Request (`req`), Response (`res`), and Next function (`next`).
*   `app.use((req, res, next) => { ... next(); })`.
*   **Routing:** `app.get('/users', (req, res) => { ... })`.

**⚠️ Interview Trap:**
*   **Q:** What happens if you forget to call `next()` or `res.send()`?
*   **A:** The request hangs forever (until timeout). The client keeps spinning.

**📝 Assignment:**
*   **Write an Express Server:** Create a server with two routes: `/` returns "Home", and `/about` returns "About Us". Add a middleware that logs the Request URL and Method for every request.

---

## Sessions 19-28: React.js

### 1. Components & Virtual DOM
**Detailed Explanation:**
*   **Virtual DOM:** A lightweight copy of the real DOM. When State changes, React updates V-DOM, diffs it with old V-DOM, and updates *only* the changed parts in Real DOM (Reconciliation). Faster than manual DOM manipulation.
*   **Uni-Directional Data Flow:** Parent -> Child (via Props). Child cannot change Parent directly (must use callback).

### 2. State & Hooks (Functional Components)
*   `useState`: Local state. `[count, setCount] = useState(0)`.
*   `useEffect`: Side effects (API calls, subscriptions). Replaces `componentDidMount`.

**⚔️ React Challenge Set (Trap-Based):**
*   **Problem 1: Stale Closure in useEffect**
    *   **Code:** `useEffect(() => { setInterval(() => console.log(count), 1000) }, [])`
    *   **The Trap:** It logs `0` forever, even if `count` changes. The closure "captured" `count` when it was 0 (at mount).
    *   **Fix:** Add `[count]` to dependency array OR use functional update `setCount(c => c + 1)`.
*   **Problem 2: Modifying State Directly**
    *   **Code:** `state.value = 5;`
    *   **The Trap:** React doesn't know you changed it. No re-render happens.
    *   **Fix:** Always use `setState({value: 5})`.

**📝 Assignment:**
*   **Write a React Component:** Create a `Timer` component using `useState` and `useEffect`. It should display a number that increases every second. Ensure you clear the interval (`clearInterval`) in the cleanup function of `useEffect` to prevent memory leaks.

### 3. Redux (State Management)
**Detailed Explanation:**
*   **Store:** Global state.
*   **Action:** Describes "What happened" (`{type: 'ADD_TODO'}`).
*   **Reducer:** Pure function `(oldState, action) => newState`.

**⚠️ Interview Trap:**
*   **Q:** Can a Reducer perform an API call?
*   **A:** **NO.** Reducers must be **Pure**. No side effects (No API, No Date.now()). API calls belong in **Middleware** like *Redux Thunk* or *Saga*.

**📝 Assignment:**
*   **Conceptual Redux Design:** You are building a "Shopping Cart". Design the State shape (JSON structure). It should hold a list of products and a list of check-out items. Write down the JSON.

---
**End of Web Technologies Notes.**
