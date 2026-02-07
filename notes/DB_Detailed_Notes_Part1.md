# Detailed Database Technologies Notes - Part 1 (Sessions 1-14)

This document covers the RDBMS portion of your syllabus, focusing on SQL, Normalization, and Procedural SQL.

---

## Session 1-4: DBMS Basics & Normalization

### 1. Conceptual Design
*   **ERD:** Entity-Relationship Diagram (Blueprint).
*   **Entities:** Tables. **Attributes:** Columns.
*   **Relationships:** 1:1, 1:N, M:N.

### 2. Normalization (Data Hygiene)
**Detailed Explanation:**
Reducing data redundancy to prevent anomalies.
*   **1NF:** Atomic values (No comma-separated lists in a cell).
*   **2NF:** 1NF + No Partial Dependency (All non-keys depend on the *whole* Primary Key).
*   **3NF:** 2NF + No Transitive Dependency (Non-key shouldn't depend on another Non-key).
*   **BCNF:** Strict 3NF.

**⚠️ Interview Trap:**
*   **Q:** Is normalization always better?
*   **A:** **No.** Normalization increases the number of tables, requiring more JOINs, which slows down READ operations. In Data Warehouses (OLAP), we often **Denormalize** for performance.

**📝 Assignment:**
*   **Design a Schema:** Given a single table `Orders(OrderID, CustomerName, CustomerPhone, ProductID, ProductName, Price)`, decompose it into 3NF (`Customers`, `Products`, `Orders`). Write the SQL schema.

---

## Sessions 5-7: SQL Commands

### 1. DDL vs DML
*   **DDL (Definition):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`. (Auto-commits).
*   **DML (Manipulation):** `INSERT`, `UPDATE`, `DELETE`. (Requires Commit).

**⚔️ SQL Challenge Set (Trap-Based):**
*   **Problem 1: DELETE vs TRUNCATE**
    *   **Code:** `DELETE FROM table;` vs `TRUNCATE TABLE table;`
    *   **The Trap:**
        *   `DELETE` scans row-by-row, logs every deletion (Slow, Rollback possible).
        *   `TRUNCATE` drops the data page (Fast, Cannot Rollback in some DBs, resets Auto-Increment).
*   **Problem 2: NULL Comparison**
    *   **Code:** `SELECT * FROM emp WHERE commission = NULL;`
    *   **The Trap:** `NULL` is not equal to anything, not even `NULL`.
    *   **Output:** Empty result. *Fix:* `WHERE commission IS NULL`.

**📝 Assignment:**
*   **Write SQL Queries:** Create a table `Employees(id, name, salary)`. Insert 3 rows. Update the salary of one employee by 10%. Delete the employee with the lowest salary. Verify results with `SELECT *`.

### 2. Joins
**Detailed Explanation:**
*   **Inner Join:** Matches only.
*   **Left (Outer) Join:** All from Left, matches from Right (NULL if no match).
*   **Cross Join:** Cartesian Product (Row A * Row B). Dangerous!

**🧠 Predict the Output:**
Table A: [1, 2]
Table B: [1, 3]
Query: `SELECT * FROM A INNER JOIN B ON A.id = B.id`
*   **Answer:** `[1]`.
Query: `SELECT * FROM A LEFT JOIN B ON A.id = B.id`
*   **Answer:** `[1, 1]`, `[2, NULL]`.

**📝 Assignment:**
*   **Write SQL Queries:** Create two tables `Students(id, name)` and `Courses(id, student_id, course_name)`. Insert matching and non-matching data. Perform `INNER JOIN`, `LEFT JOIN`, and `RIGHT JOIN` to observe the differences in the result set.

---

## Session 8: ACID & Storage Engines

### 1. ACID Properties
**Detailed Explanation:**
*   **Atomicity:** All or Nothing transaction.
*   **Consistency:** DB remains valid before/after transaction.
*   **Isolation:** Transactions don't interfere.
*   **Durability:** Once committed, data survives power loss.

**📝 Assignment:**
*   **Write a Transaction:** Use `START TRANSACTION;`. Insert a record. Run a `SELECT`. Then `ROLLBACK;`. Verify the record is gone. Then repeat with `COMMIT;` and verify the record stays.

### 2. MySQL Storage Engines
*   **MyISAM:** Fast reads. No Transactions. Table-level locking. (Legacy).
*   **InnoDB:** ACID compliant. Row-level locking. Supporting Foreign Keys. (Default).

**📝 Assignment:**
*   **Write SQL:** Create a table `OldData` using `ENGINE=MyISAM` and `NewData` using `ENGINE=InnoDB`. Try to create a Foreign Key on `OldData` (it should fail or be ignored, depending on version).

---

## Sessions 9-14: Procedural SQL (PL/SQL)

### 1. Stored Procedures
**Detailed Explanation:**
Pre-compiled SQL code stored in the DB.
*   **Benefits:**
    1.  **Performance:** Parsed once, executed many times.
    2.  **Security:** Grant execute permission without giving table access.
    3.  **Network:** Reduces traffic (Send name of proc instead of giant query).

**⚠️ Interview Trap:**
*   **Q:** What is the difference between a Stored Procedure and a Function?
*   **A:**
    *   **Function:** Must return a value. Can be used in SELECT (`SELECT myFunc(col)...`). Cannot change DB state (in strict mode).
    *   **Procedure:** May or may not return. Used with `CALL`. Can manage Transactions.

**📝 Assignment:**
*   **Write a Stored Procedure** named `GiveBonus` that takes `emp_id` and `amount`. It should update the employee's salary by adding the amount. Call it for an existing employee.

### 2. Triggers
**Detailed Explanation:**
Code that runs automatically (Before/After) an event (Insert/Update/Delete).
*   **Use Cases:** Auditing (Log old value before update), Validation.

**⚔️ SQL Challenge Set (Trap-Based):**
*   **Problem 1: Infinite Trigger Loop**
    *   **Code:** Create an AFTER UPDATE trigger on Table A that updates Table A.
    *   **The Trap:** Update -> Trigger -> Update -> Trigger... Recursion.
    *   **Output:** DB Error (Max recursion depth exceeded).
*   **Problem 2: Cursor Exhaustion**
    *   **Code:** Open cursor, iterate, return without Closing.
    *   **The Trap:** Memory Leak on DB server.
    *   **Fix:** Always `CLOSE cursor_name;`.

**📝 Assignment:**
*   **Write a Trigger** named `BeforeDeleteAudit`. Before deleting a row from `Employees`, insert the employee's name and deletion timestamp into a `DeletedEmployees` audit table. Test it by deleting a user.

---
*(End of Part 1)*
