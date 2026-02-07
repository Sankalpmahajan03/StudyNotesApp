# Detailed Web-based Java Programming Notes - Part 1 (Sessions 1-13)

This document covers the **Java EE** and **ORM** portion of your syllabus, focusing on how Java apps talk to Databases and how the traditional Web/Servlet model works.

---

## Session 1 & 2: JDBC (Java Database Connectivity)

### 1. Architecture
**Detailed Explanation:**
*   **Driver:** The bridge between Java and DB.
*   **Connection:** A session with the DB. (Expensive to create).
*   **Statement:** Executes static SQL. (Vulnerable to Injection).
*   **PreparedStatement:** Pre-compiles SQL. Parameters are substituted. (Safe from Injection).
*   **ResultSet:** The table of data returned.

**⚠️ Interview Trap:**
*   **Q:** Why is `PreparedStatement` faster than `Statement`?
*   **A:** The DB parses and compiles the SQL plan **once**. When you run it 100 times with different parameters, it reuses the plan. `Statement` forces re-parsing every time.

**⚔️ JDBC Challenge Set (Trap-Based):**
*   **Problem 1: Resource Leak**
    *   **Code:** `conn = DriverManager.getConnection(...); stmt = conn.createStatement(); rs = stmt.executeQuery(...); return;`
    *   **The Trap:** Connection is never closed. Pool runs out. App crashes.
    *   **Fix:** Use **Try-With-Resources** (`try(Connection c = ...)`) to close auto-magically.
*   **Problem 2: SQL Injection**
    *   **Code:** `sql = "SELECT * FROM users WHERE name = '" + name + "'";`
    *   **The Trap:** If name is `' OR '1'='1`, user dumps the whole table.
    *   **Fix:** Use `PreparedStatement` (`?` placeholders).

**📝 Assignment:**
*   **Write a JDBC Snippet:** Use `try-with-resources` to establish a connection to a MySQL DB (url: `jdbc:mysql://localhost:3306/mydb`). Insert a new user ("John", "Doe") using a `PreparedStatement`.

---

## Sessions 4-7: Servlets

### 1. Life Cycle
**Detailed Explanation:**
1.  **Load Class:** ClassLoader loads Servlet class.
2.  **Instantiate:** Container creates Object.
3.  **Init (`init()`):** Called ONCE. Setup resources.
4.  **Service (`service()`):** Called per Request. Dispatches to `doGet`/`doPost`.
5.  **Destroy (`destroy()`):** Called before server shutdown.

**⚠️ Interview Trap:**
*   **Q:** Are Servlets Thread-Safe?
*   **A:** **NO.** Check the content. One Instance handles Multiple Requests (Threads) concurrently. accessing instance variables without synchronization leads to race conditions.

### 2. Session Tracking
*   **Cookies:** Stored on Client. Small (4KB). Insecure.
*   **HttpSession:** Stored on Server. Secure. Identified by JSESSIONID cookie.

**📝 Assignment:**
*   **Write a Servlet:** Create a class `HelloServlet` extending `HttpServlet`. Override `doGet`. Read a query parameter `username`. If it exists, print "Welcome, [username]"; otherwise, print "Hello Guest".

---

## Sessions 8-9: JSP (JavaServer Pages)

### 1. JSP Internals
**Detailed Explanation:**
*   JSP is **translated** into a Servlet.
*   `<% code %>`: Scriptlet (Avoid).
*   `${variable}`: Expression Language (EL). (Use this).

**💡 Scriptlets vs JSTL**
*   **Scriptlets:** Mix Java logic with HTML. Messy. Hard to test.
*   **JSTL (Tag Library):** XML-like tags (`<c:forEach>`). Clean separation of View and Logic.

**📝 Assignment:**
*   **Write a JSP Snippet:** Assume the request has a list of strings named `fruits`. Use JSTL `<c:forEach>` to iterate over them and display each in an `<li>` tag inside a `<ul>`.

---

## Sessions 10-13: Hibernate (ORM)

### 1. Architecture
**Detailed Explanation:**
*   **SessionFactory:** Heavyweight (Created once). Thread-safe factory for Sessions.
*   **Session:** Lightweight interaction (One per transaction/request). NOT Thread-safe.
*   **Transaction:** Unit of work.

**⚠️ Interview Trap:**
*   **Q:** What is the difference between `get()` and `load()`?
*   **A:**
    *   `get()`: Hits DB immediately. Returns null if not found.
    *   `load()`: Returns a **Proxy** (fake object). Hits DB only when you access a property. Throws Exception if not found.

**⚔️ Hibernate Challenge Set (Trap-Based):**
*   **Problem 1: LazyInitializationException**
    *   **Code:** Load Parent. Close Session. Access `parent.getChildren()`.
    *   **The Trap:** Children were Lazy Loaded. Since Session is closed, Hibernate cannot go back to DB to fetch them.
    *   **Fix:** Close session *after* usage, or use `JOIN FETCH`.
*   **Problem 2: N+1 Select Problem**
    *   **Scenario:** Fetch 100 Users. Loop and print `user.Address.City`.
    *   **The Trap:** 1 Query for Users + 100 Queries for Addresses.
    *   **Fix:** Eager fetching (`FetchType.EAGER` or HQL `join fetch`).

**📝 Assignment:**
*   **Write a Hibernate Entity:** Create a class `Product` mapped to table `products`. Add fields `id` (Primary Key, Auto Generated), `name`, and `price`. Use standard JPA annotations.

---
*(End of Part 1)*
