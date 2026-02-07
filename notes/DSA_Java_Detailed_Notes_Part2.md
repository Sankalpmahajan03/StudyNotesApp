# Detailed Algorithms & Data Structures with Java - Part 2 (Sessions 10-18)

This document covers the second half of your DSA syllabus, focusing on advanced algorithms (Sorting, Graph theory) and design paradigms.

---

## Sessions 10, 11 & 12: Searching and Sorting Algorithms

### 1. Searching
**Detailed Explanation:**
*   **Sequential (Linear) Search:** Check every item one by one. O(n). Used for unsorted data.
*   **Binary Search:** Divide-and-Conquer on SORTED data. Compare middle element. Eliminate half. O(log n).

**⚠️ Interview Trap:**
*   **Q:** Can you use Binary Search on a Linked List?
*   **A:** Technically yes, but it defeats the purpose. Finding the "middle" element in a Linked List takes O(n), so the total complexity becomes O(n), not O(log n). Use Arrays for Binary Search.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Integer Overflow**
    *   **Code:** `mid = (low + high) / 2;`
    *   **The Trap:** Sum exceeds Integer.MAX_VALUE.
    *   **Output:** Negative index. Use `mid = low + (high - low) / 2`.
*   **Problem 2: Search Not Found**
    *   **Code:** `return -1` vs `throw Exception`.
    *   **The Trap:** Returning 0 or specific value might conflict with valid data. -1 is a standard convention.

**📝 Assignment:**
*   **Write a program** that populates an array with 20 random numbers, sorts them, and then uses Binary Search to find a specific number provided by the user.

### 2. Sorting
**Detailed Explanation:**
*   **O(n^2):** Bubble, Selection, Insertion. (Good for small datasets).
*   **O(n log n):** Merge Sort, Quick Sort, Heap Sort. (Standard for large datasets).
*   **Merge Sort:** Stable, uses extra space O(n). Divide & Conquer.
*   **Quick Sort:** Unstable, in-place (O(log n) stack). Worst case O(n^2) if pivot is bad (already sorted array).

**💡 Why is QuickSort preferred over MergeSort for Arrays?**
*   **Why:** QuickSort requires less extra space (in-place) and has good cache locality. MergeSort allocates a whole new array for merging, which is memory-heavy.
*   **Alternative:** Use MergeSort for Linked Lists (doesn't need random access).

**🧠 Predict the Output:**
Array: `[5, 1, 4, 2, 8]`
Bubble Sort (Pass 1):
1.  (5,1) -> (1,5) `[1, 5, 4, 2, 8]`
2.  (5,4) -> (4,5) `[1, 4, 5, 2, 8]`
3.  (5,2) -> (2,5) `[1, 4, 2, 5, 8]`
4.  (5,8) -> OK `[1, 4, 2, 5, 8]`
*   **Answer:** After Pass 1, the largest element (8) is bubbled to the end.

**📝 Assignment:**
*   **Write a program** implementing the **Partition** logic of QuickSort. Take an array and a pivot element, and rearrange it so elements smaller than pivot are on left, and larger are on right.

---

## Session 13: Hashing

### 1. Hash Tables & Collisions
**Detailed Explanation:**
Mapping keys to values using a Hash Function. O(1) average lookup.
*   **Collision:** Two keys map to same index. `hash("AB") == hash("BA")` (maybe).
*   **Resolution:**
    *   **Chaining:** Linked List at each bucket. (Java's HashMap).
    *   **Open Addressing:** Find next empty slot (Linear Probing, Quadratic Probing).

**⚠️ Interview Trap:**
*   **Q:** What is the worst-case complexity of a HashMap?
*   **A:** **O(n)**. If all keys collide (bad hash function), they end up in one long Linked List. Java 8 improves this to O(log n) by using Balanced Trees after 8 collisions.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Mutable Keys**
    *   **Code:** Insert object as key. Change object field. Try to retrieve.
    *   **The Trap:** Hashcode changes. You look in wrong bucket.
    *   **Output:** `null`. Data lost.
*   **Problem 2: Bad Hash Function**
    *   **Code:** `return 1;` (Constant).
    *   **The Trap:** Everything goes to Bucket 1.
    *   **Output:** Performance degrades to O(n) (Linked List).

**📝 Assignment:**
*   **Write a program** that accepts a string from the user and finds the **first non-repeating character** using a `HashMap` (or `LinkedHashMap` to preserve order) to store frequency counts.

---

## Sessions 14, 15 & 16: Graphs

### 1. Graph Terminology & Traversals
**Detailed Explanation:**
Vertices (Nodes) and Edges (Connections). Directed vs Undirected. Weighted vs Unweighted.
*   **BFS (Breadth-First):** Explore neighbors first. Use **Queue**. (Shortest path in unweighted graph).
*   **DFS (Depth-First):** Explore as deep as possible. Use **Stack** (or Recursion). (Maze solving, Cycle detection).

**💡 Why use Adjacency List over Matrix?**
*   **Why:** Sparse Graphs. If you have 1000 nodes but only 10 edges, Matrix uses 1000x1000 memory (mostly zeros). List uses memory only for existing edges.

**📝 Assignment:**
*   **Write a program** representing a Graph using an **Adjacency Matrix**. Add methods to `addEdge(v, w)` and `printGraph()`.

### 2. Shortest Path Algorithms
*   **Dijkstra:** Greedy. Shortest path from Source to All nodes. Non-negative weights only.
*   **Floyd-Warshall:** Dynamic Programming. All-pairs shortest path. Allows negative weights (but no negative cycles).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Dijkstra with Negative Weights**
    *   **Code:** Graph has edge -5.
    *   **The Trap:** Dijkstra assumes once a node is visited, its shortest distance is final. Negative edge might make a "longer" path actually shorter later.
    *   **Output:** Incorrect Shortest Path. Use Bellman-Ford.
*   **Problem 2: Infinite Loop in DFS**
    *   **Code:** Traversing a cyclic graph without `visited` array.
    *   **The Trap:** You keep going A->B->A->B...
    *   **Output:** `StackOverflowError`. Always mark nodes as visited!

**📝 Assignment:**
*   **Write a program** that implements Dijkstra’s algorithm to find the shortest path from a source node to all other nodes in a weighted graph.

---

## Sessions 17 & 18: Algorithm Design Techniques

### 1. Design Paradigms
**Detailed Explanation:**
*   **Brute Force:** Try all possibilities. Simple, slow. (e.g., Traveling Salesman O(n!)).
*   **Divide & Conquer:** Split, Solve, Combine. (Merge Sort).
*   **Greedy:** Local optimal choice at each step. Fast, but doesn't always guarantee global global optimum. (Dijkstra, Prim's).
*   **Dynamic Programming (DP):** Break into overlapping subproblems + Memoization (caching results). (Fibonacci, 0/1 Knapsack).
*   **Backtracking:** Build solution step-by-step, remove if it fails constraints. (N-Queens, Sudoku).

**⚠️ Interview Trap:**
*   **Q:** Is Dijkstra Greedy or DP?
*   **A:** **Greedy.** It always picks the closest known node next.

**🧠 Predict the Output (DP vs Recursion):**
`fib(5)`
*   **Recursion:** Calculates fib(3) multiple times. Exponential O(2^n).
*   **DP:** Calculates fib(3) once, stores it in array `memo[3]`. Linear O(n).

**📝 Assignment:**
*   **Write a program** to solve the **0/1 Knapsack Problem** using Dynamic Programming. Given weights and values of N items and a max capacity, find maximum value.

---
**End of Detailed Notes Part 2.**
