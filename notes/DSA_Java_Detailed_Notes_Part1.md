# Detailed Algorithms & Data Structures with Java - Part 1 (Sessions 1-9)

This document covers the first half of your DSA syllabus, focusing on foundational data structures, recursion, and trees.

---

## Session 1: Problem Solving & Computational Thinking

### 1. Problem Solving Basics
**Detailed Explanation:**
Problem Solving is not just coding; it's a mental process.
1.  **Define:** Understand the inputs, outputs, and constraints.
2.  **Algorithm:** Step-by-step logic (pseudocode).
3.  **Flowchart:** Visual representation.
4.  **Implementation:** Coding in Java.

**💡 Why Computational Thinking?**
*   **Why:** It breaks complex problems into smaller, manageable chunks (Decomposition).
*   **Pattern Recognition:** Finding similarities in problems (e.g., this problem is just "Shortest Path" in disguise).

**⚠️ Interview Trap:**
*   **Q:** Is an algorithm language-dependent?
*   **A:** **No.** An algorithm is a logical sequence. It can be implemented in Java, C++, Python, etc.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Integer Overflow in Logic**
    *   **Code:** `int mid = (low + high) / 2;` (Binary Search).
    *   **The Trap:** If `low` and `high` are very large (near `Integer.MAX_VALUE`), adding them causes overflow (negative number).
    *   **Output:** IndexOutOfBoundsException. *Fix:* `mid = low + (high - low) / 2;`.

**📝 Assignment:**
*   **Write a program** that takes an input `N` and calculates its Factorial using a simple iterative approach (for loop). Add checks to ensure inputs are non-negative.
*   **Problem 2: Infinite Loop Condition**
    *   **Code:** `while(i != 10) { i += 2; }` (starting i=1).
    *   **The Trap:** `i` goes 1, 3, 5, 7, 9, 11... It never hits exactly 10.
    *   **Output:** Infinite Loop. Use `<` or `<=` comparisons instead of `!=`.

---

## Sessions 2 & 3: Basic Data Structures (Arrays, Stacks, Queues)

### 1. Complexity Analysis (Big O)
**Detailed Explanation:**
*   **Big O:** Worst-case scenario (Upper Bound).
*   **Big Omega (Ω):** Best-case.
*   **Big Theta (Θ):** Average-case.
*   **Common Complexities:**
    *   O(1): Constant (Access array index).
    *   O(log n): Logarithmic (Binary Search).
    *   O(n): Linear (Looping through array).
    *   O(n^2): Quadratic (Nested loops).

**⚠️ Interview Trap:**
*   **Q:** What is the complexity of `str.length()` in Java?
*   **A:** **O(1)**. Java functions store the length, it doesn't count characters every time.

**🧠 Predict the Output:**
```java
for(int i=0; i<n; i++) {
    for(int j=i; j<n; j++) {
        System.out.println(i + j);
    }
}
```
*   **Answer:** O(n^2). Even though inner loop starts at `i`, it roughly runs n/2 times on average. n * n/2 is still O(n^2).

**📝 Assignment:**
*   **Write a program** that implements two methods to sum numbers from 1 to N: one using a loop (O(n)) and one using the formula `n*(n+1)/2` (O(1)). Measure the execution time for N=10,000,000 using `System.nanoTime()`.

---

### 2. Stacks (LIFO)
**Detailed Explanation:**
Last In, First Out. Like a stack of plates.
*   **Operations:** `push()`, `pop()`, `peek()`.
*   **Implementation:** Using Array (Fixed size) or LinkedList (Dynamic).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Stack Underflow**
    *   **Code:** `Stack s = new Stack(); s.pop();`
    *   **The Trap:** Popping from an empty stack.
    *   **Output:** `EmptyStackException`. Always check `!isEmpty()` before popping.
*   **Problem 2: Memory Leak in Array Implementation**
    *   **Code:** `pop() { return arr[top--]; }` (Java implementation).
    *   **The Trap:** The array still holds the reference to the object at `top+1`. GC cannot collect it.
    *   **Fix:** `Object val = arr[top]; arr[top] = null; top--; return val;` (Loitering object optimization).

**📝 Assignment:**
*   **Write a program** that uses the `Stack` class to reverse a string. (Input: "Java", Output: "avaJ"). Push characters onto the stack and pop them off.

---

### 3. Queues (FIFO)
**Detailed Explanation:**
First In, First Out. Like a movie ticket line.
*   **Circular Queue:** Reuses empty spaces at the beginning of the array when the end is reached. Solves the "Wasted Space" problem of linear array queues.

**⚠️ Interview Trap:**
*   **Q:** How do you detect full condition in Circular Queue?
*   **A:** `(rear + 1) % size == front`.

**📝 Assignment:**
*   **Write a program** to implement a Queue using two Stacks. Define `enqueue` and `dequeue` operations.

---

## Sessions 4 & 5: Linked Lists

### 1. Singly vs Doubly Linked List
**Detailed Explanation:**
*   **Singly:** Node { data, next }. Forward navigation only. O(n) to delete (need to find previous node).
*   **Doubly:** Node { prev, data, next }. Bi-directional. O(1) delete if you have the node reference.

**💡 Why Linked List over Array?**
*   **Why:** Dynamic size. No need to pre-allocate memory. Efficient insertions/deletions at the start (O(1) vs O(n) for array shifting).
*   **Trade-off:** Random access is O(n) (must traverse). Extra memory for pointers.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Lost Head Reference**
    *   **Code:** `head = head.next;` (To move forward).
    *   **The Trap:** You just lost the first node forever. If you didn't save it, you can never go back.
    *   **Output:** The start of the list is garbage collected.
*   **Problem 2: Loop Detection (Infinite Traversal)**
    *   **Code:** `while(curr != null) { curr = curr.next; }` (On a circular list).
    *   **The Trap:** Reference never becomes null in a circular list.
    *   **Output:** Infinite Loop.

**🧠 Predict the Output:**
```java
Node slow = head;
Node fast = head;
while(fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if(slow == fast) return true;
}
return false;
```
*   **Answer:** `true` if there is a Cycle (Floyd's Cycle Detection). `false` if linear.

**📝 Assignment:**
*   **Write a program** that creates a Singly Linked List and finds the **middle element** in one pass (using the Slow/Fast pointer technique).

---

## Session 6: Recursion

### 1. Recursion Mechanics
**Detailed Explanation:**
A function calling itself.
*   **Base Case:** The condition to stop recursion. Without this -> StackOverflow.
*   **Recursive Step:** Reducing the problem toward the base case.

**💡 Why Recursion?**
*   **Why:** Cleaner code for Tree/Graph traversals and Divide & Conquer (Merge Sort).
*   **Trade-off:** Uses Stack memory (overhead). Iteration is usually faster and safer for simple logic.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Missing Return in Recursive Branch**
    *   **Code:** `int fact(int n) { if(n==1) return 1; fact(n-1); }`
    *   **The Trap:** You calculated `fact(n-1)` but didn't *return* it.
    *   **Output:** Compile Error: Missing return statement.
*   **Problem 2: Incorrect Base Case**
    *   **Code:** `fib(n) { if(n==1) return 1; return fib(n-1) + fib(n-2); }`
    *   **The Trap:** What about n=0? It calculates fib(-1), fib(-2)...
    *   **Output:** `StackOverflowError`. Base case must cover 0 and 1.

**📝 Assignment:**
*   **Write a recursive program** to solve the Tower of Hanoi puzzle for N=3 discs. Print the moves.

---

## Sessions 7, 8 & 9: Trees & Applications

### 1. Binary Trees & BST
**Detailed Explanation:**
*   **Binary Tree:** Each node has at most 2 children.
*   **BST (Binary Search Tree):** Left < Root < Right. Allows O(log n) search.
*   **Complete Binary Tree:** All levels filled, except possibly the last (filled left-to-right). Used in Heaps.

**⚠️ Interview Trap:**
*   **Q:** Is a BST always O(log n)?
*   **A:** **NO.** If the tree is skewed (1-2-3-4-5), it becomes a Linked List, search is O(n). You need Self-Balancing Trees (AVL, Red-Black) to guarantee O(log n).

**📝 Assignment:**
*   **Write a program** illustrating a Binary Search Tree (BST). Implement an `insert(int value)` method that places the value in the correct position (Left < Root < Right).

### 2. Tree Traversals
**Detailed Explanation:**
*   **InOrder (Left, Root, Right):** Returns sorted data for BST.
*   **PreOrder (Root, Left, Right):** Good for copying trees.
*   **PostOrder (Left, Right, Root):** Good for deleting trees (delete children first).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Modifying Key while Traversing**
    *   **Code:** Change a node value during InOrder traversal of a BST.
    *   **The Trap:** You might break the BST property (Left < Root < Right). Subsequent searches will fail.
    *   **Output:** Corrupted Data Structure.
*   **Problem 2: Null Pointer in Traversal**
    *   **Code:** `print(root.left.data)` without checking if left is null.
    *   **The Trap:** Leaf nodes have null children.
    *   **Output:** `NullPointerException`. Always check `if(node != null)`.

**📝 Assignment:**
*   **Write a program** that constructs a simple binary tree and performs all three traversals: InOrder, PreOrder, and PostOrder. Print the results for each.

---
*(End of Part 1)*
