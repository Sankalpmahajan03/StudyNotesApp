# Detailed Microsoft .NET Technologies Notes - Part 2 (Sessions 13-25)

This document covers the **ASP.NET Core** portion of your syllabus, focusing on Web Development (MVC), ORM (Entity Framework), and API creation.

---

## Session 13-17: ASP.NET Core MVC

### 1. Request Pipeline (Middleware)
**Detailed Explanation:**
*   **Pipeline:** A series of components (Middleware) that process every HTTP Request.
*   **Order Matters:** ExceptionHandler -> StaticFiles -> Routing -> Auth -> Endpoints.
*   **Routing:** Maps URL (`/Home/Index`) to Controller Action (`HomeController.Index()`).

**⚠️ Interview Trap:**
*   **Q:** What is the difference between `UseRouting` and `UseEndpoints`?
*   **A:**
    *   `UseRouting`: Matches the URL to an endpoint (but doesn't run it).
    *   `UseEndpoints`: Executes the matched endpoint (Controller Action). Middleware *between* them (like Auth) can inspect which endpoint was selected before it runs.

**📝 Assignment:**
*   **Write a Code Snippet** for `Program.cs` that adds a custom middleware: `app.Use(async (context, next) => { Console.WriteLine("Request!"); await next(); });`. Run a web app and see the logs.

### 2. Controllers & Actions
*   **Controller:** Handles user input. Returns `IActionResult` (`View`, `Json`, `File`).
*   **ViewBag/ViewData:** Dynamic dictionary to pass small data to View. (Weakly typed).
*   **ViewModel:** Strongly typed definition of data for the View. (Preferred).

**⚔️ MVC Challenge Set (Trap-Based):**
*   **Problem 1: Hidden Input Tampering**
    *   **Context:** Edit form with `<input type="hidden" name="Id" value="10" />`.
    *   **The Trap:** User can edit HTML in browser DevTools to change ID to "12". If you trust this ID blindly for update, user can overwrite someone else's data (Overposting Attack).
    *   **Fix:** Validate user ownership on Server Side.
*   **Problem 2: CSRF (Cross-Site Request Forgery)**
    *   **Context:** A malicious site sends a POST request to your bank.
    *   **The Trap:** Browser automatically sends cookies. Your site thinks the user authorized it.
    *   **Fix:** Use `[ValidateAntiForgeryToken]` on POST actions.

**📝 Assignment:**
*   **Write a Controller** named `HomeController` with an Action `Index` that returns a View, and an Action `Time` that returns the current server time as JSON.

---

## Session 18-19: Entity Framework Core (OR Mapper)

### 1. Code First Approach
**Detailed Explanation:**
1.  Define C# Classes (`User`, `Order`).
2.  Create `DbContext`.
3.  Add Migration (`dotnet ef migrations add InitialCreate`).
4.  Update Database (`dotnet ef database update`). => EF creates SQL tables for you.

**⚠️ Interview Trap:**
*   **Q:** What is Lazy Loading vs Eager Loading?
*   **A:**
    *   **Lazy (Default in older EF):** Loads related data (Orders) only when you access the property. Can cause **N+1 Problem** (1 query for user + N queries for N orders).
    *   **Eager (`.Include()`):** Loads related data in the initial JOIN query. (Faster for lists).

**⚔️ EF Core Challenge Set (Trap-Based):**
*   **Problem 1: Tracking vs NoTracking**
    *   **Code:** `db.Users.AsNoTracking().FirstOrDefault(u => u.Id == 1); user.Name = "New"; db.SaveChanges();`
    *   **The Trap:** `AsNoTracking` tells EF *not* to watch this object for changes (Speed optimization). `SaveChanges` will do nothing because EF doesn't know you changed the name.
    *   **Fix:** User normal query for updates.
*   **Problem 2: Client vs Server Evaluation**
    *   **Code:** `db.Users.Where(u => u.Name.Split(' ')[0] == "John")`
    *   **The Trap:** SQL doesn't know C# method `Split`. EF used to pull *all* data and filter in memory (Slow). Modern EF Core throws Runtime Exception to warn you.
    *   **Fix:** Use SQL-compatible functions like `EF.Functions.Like`.

**📝 Assignment:**
*   **Write a Model Class** `Product` (Id, Name, Price). Write the **Entity Framework Core commands** (comments or actual CLI) to:
    1.  Add a Migration named "Initial".
    2.  Update the Database.

---

## Session 21-23: Web API (REST)

### 1. REST (Representational State Transfer)
**Detailed Explanation:**
*   **Stateless:** Server remembers nothing between requests.
*   **Resources:** URLs represent Nouns (`/api/products`).
*   **Verbs:** Actions (`GET`, `POST`, `PUT`, `DELETE`).
*   **Attributes:** `[HttpGet]`, `[HttpPost]`, `[FromBody]`, `[FromRoute]`.

**⚠️ Interview Trap:**
*   **Q:** Difference between `PUT` and `PATCH`?
*   **A:**
    *   `PUT`: Replaces the *entire* resource. (If you omit a field, it becomes null).
    *   `PATCH`: Partially updates *only* the specified fields.

### 2. CORS (Cross-Origin Resource Sharing)
*   Browser security prevents JS on `domainA.com` from calling API on `domainB.com`.
*   Server must send header `Access-Control-Allow-Origin: domainA.com` to allow it.

**📝 Assignment:**
*   **Write a Web API Controller** `ProductsController` with a `[HttpGet]` method that returns a list of hardcoded products. Test it using Postman or a Browser.

---

## Sessions 24-25: React Integration

### 1. Flow
1.  **React:** Fetches data using `fetch()` or `axios`.
2.  **API:** Returns JSON.
3.  **React:** Updates State (`useState`).
4.  **React:** Re-renders View.

**⚔️ Integration Challenge Set (Trap-Based):**
*   **Problem 1: CORS missing**
    *   **Code:** React runs on port 3000. API runs on port 5000. Call API.
    *   **The Trap:** Browser blocks request. "No 'Access-Control-Allow-Origin' header is present".
    *   **Fix:** Enable CORS in ASP.NET `services.AddCors()`.
*   **Problem 2: Props Drilling**
    *   **Context:** Passing user data from `App` -> `Layout` -> `Header` -> `UserProfile`.
    *   **The Trap:** Hard to maintain.
    *   **Fix:** Use **Context API** or Redux for global state.

**📝 Assignment:**
*   **Write a JavaScript Fetch Call** (frontend code) that calls your `ProductsController` API and logs the JSON response to the console.
    ```javascript
    fetch('https://localhost:5001/api/products')
      .then(response => response.json())
      .then(data => console.log(data));
    ```

---
**End of .NET Notes.**
