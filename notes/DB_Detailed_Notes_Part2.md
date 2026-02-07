# Detailed Database Technologies Notes - Part 2 (Sessions 15-18)

This document covers the NoSQL portion of your syllabus, focusing on database theory for distributed systems and MongoDB.

---

## Session 15: NoSQL & CAP Theorem

### 1. RDBMS vs NoSQL
**Detailed Explanation:**
*   **RDBMS (SQL):** Structured, Schema-first, Vertical Scaling, ACID transactions. Good for Complex Joins/Financials.
*   **NoSQL:** Flexible Schema, Horizontal Scaling, BASE consistency. Good for Big Data/Content Management.
*   **Types:** Key-Value (Redis), Document (MongoDB), Column (Cassandra), Graph (Neo4j).

**⚠️ Interview Trap:**
*   **Q:** Is NoSQL faster than SQL?
*   **A:** **It depends.** NoSQL is faster for simple Reads/Writes (O(1) Key lookup) and partitioning across servers. But if you need to JOIN 5 tables, SQL is optimized for that engine-level join, whereas NoSQL requires app-level joining (Slow).

**📝 Assignment:**
*   **Conceptual Design:** Model a "User Profile" for a Social Media App. In SQL, you might splice it into `Users` and `UserInterests` tables. In NoSQL, design a single JSON document that embeds interests as an array. Write both schemas down.

### 2. CAP Theorem
**Detailed Explanation:**
In a Distributed System, you can only pick 2 out of 3:
1.  **Consistency:** Every read receives the most recent write or an error.
2.  **Availability:** Every request receives a (non-error) response, without guarantee that it contains the most recent write.
3.  **Partition Tolerance:** The system continues to operate despite an arbitrary number of messages being dropped/delayed by the network.
*   **RDBMS:** Usually CA (Single Server) or CP (Cluster with blocking replication).
*   **NoSQL:** Usually AP (Eventual Consistency).

**💡 BASE Model (NoSQL):**
*   **B**asically **A**vailable.
*   **S**oft state.
*   **E**ventual consistency.

**📝 Assignment:**
*   **Conceptual Analysis:** Research why a Banking System chooses ACID (RDBMS) over BASE (NoSQL), whereas a Twitter Feed might choose BASE. Write a 2-line summary.

---

## Sessions 16-18: MongoDB

### 1. Document Structure
**Detailed Explanation:**
*   **JSON (JavaScript Object Notation):** Text format.
*   **BSON (Binary JSON):** MongoDB's internal storage format. Supports extra types (Date, Binary) and is traversable quickly.
*   **Collection:** Table.
*   **Document:** Row.
*   **Field:** Column.

**⚠️ Interview Trap:**
*   **Q:** Does MongoDB have a Schema?
*   **A:** It is **Schema-less** (or Schema-flexible). Documents in the same collection can have different fields. However, in production, we usually check schemas at the Application (Mongoose) level.

**📝 Assignment:**
*   **Write a JSON Document** representing a "Course". Include fields: `title` (String), `credits` (Number), `tags` (Array of Strings), and `instructor` (Embedded Object with name and email).

### 2. CRUD Operations
*   `db.users.insertOne({name: "John"})`
*   `db.users.find({age: {$gt: 18}})`
*   `db.users.updateOne({name: "John"}, {$set: {age: 30}})`
*   `db.users.deleteOne(...)`

**📝 Assignment:**
*   **Write MongoDB Shell Commands** to:
    1.  Insert 3 products (name, price, category).
    2.  Find all products in 'Electronics' category.
    3.  Update the price of 'Laptop' to 1000.
    4.  Delete the cheapest product.

**⚔️ MongoDB Challenge Set (Trap-Based):**
*   **Problem 1: Update vs Replace**
    *   **Code:** `db.users.update({name: "John"}, {age: 30})` (Older Syntax)
    *   **The Trap:** Without `$set`, it **REPLACES** the entire document. The `name` field is gone! The doc becomes just `{_id: ..., age: 30}`.
    *   **Fix:** Always use `$set` operator: `{$set: {age: 30}}`.
*   **Problem 2: Case Sensitivity**
    *   **Code:** `db.users.find({Name: "John"})` vs field `name`.
    *   **The Trap:** MongoDB is case-sensitive. It returns 0 results.

---
**End of Database Notes.**
