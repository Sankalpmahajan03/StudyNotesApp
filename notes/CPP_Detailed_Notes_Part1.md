# Detailed C++ Programming Notes - Part 1 (Sessions 1-9)

This document covers the first half of your C++ syllabus, focusing on the transition from C to C++, Memory Management, Pointers, and Core OOP concepts.

---

## Session 1: Getting Started

### 1. C++ vs C
**Detailed Explanation:**
C++ is a superset of C.
*   **Paradigm:** C is Procedural. C++ is Object-Oriented (and Multi-paradigm).
*   **Memory:** C uses `malloc/free`. C++ uses `new/delete`.
*   **Input/Output:** C uses `printf/scanf`. C++ uses `cout/cin` (Streams).
*   **Features:** C++ adds Classes, Inheritance, Polymorphism, References, Templates, and Exception Handling.

**💡 Why C++?**
*   **Why:** It combines the **performance of C** (low-level hardware access) with **high-level abstractions** (Classes). Used in Game Engines (Unreal), Browsers (Chrome), and HFT (High-Frequency Trading).

**⚠️ Interview Trap:**
*   **Q:** Is C++ a purely Object-Oriented language?
*   **A:** **No.** You can write C-style procedural code in C++ (just `main()` without classes). Java is much stricter about OOP. Smalltalk is purely OOP.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Returns in Main**
    *   **Code:** `void main() { ... }`
    *   **The Trap:** `main` must return `int` in standard C++. `void main` is non-standard (though some old compilers allow it).
    *   **Output:** Compiler Warning/Error. Always use `int main() { return 0; }`.
*   **Problem 2: Uninitialized Variables**
    *   **Code:** `int x; cout << x;`
    *   **The Trap:** Local variables are not initialized to 0. They contain "garbage values" (whatever was in that memory address).
    *   **Output:** Random number (e.g., -858993460).

**📝 Assignment:**
*   **Write a program** that prints "Hello World" using `cout`, accepts an integer input using `cin`, and returns `0` from the `main` function.

---

## Sessions 2 & 3: Beginning with C++

### 1. Tokens, Operators, & Initialization
**Detailed Explanation:**
*   **Tokens:** Keywords, Identifiers, Literals.
*   **Initialization:**
    *   `int x = 5;` (Copy initialization).
    *   `int x(5);` (Direct initialization - C++ style).
    *   `int x{5};` (Uniform initialization - C++11). Safer (prevents narrowing).

**⚠️ Interview Trap:**
*   **Q:** What is the difference between `i++` and `++i` in a loop?
*   **A:** Semantically same result for integers, but `++i` (Pre-increment) is slightly faster for **Objects/Iterators** because `i++` (Post-increment) creates a temporary copy of the object before incrementing.

**🧠 Predict the Output:**
```cpp
int x = 10;
int y = x++;
int z = ++x;
cout << y << " " << z;
```
*   **Answer:** `10 12`.
    *   `y` gets 10, then `x` becomes 11.
    *   `x` becomes 12, then `z` gets 12.

**📝 Assignment:**
*   **Write a program** that initializes three integer variables using three different styles: Copy `int x=1`, Direct `int y(2)`, and Uniform `int z{3}`. Print them.

---

## Session 4: Control Statements & Arrays

### 1. Switch & Loops
**Detailed Explanation:**
Standard procedural logic.
*   **Break:** Exits loop.
*   **Continue:** Skips to next iteration.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Array Out of Bounds**
    *   **Code:** `int arr[5]; arr[5] = 10;`
    *   **The Trap:** C++ does NOT check array bounds. It will overwrite memory outside the array.
    *   **Output:** Undefined Behavior. It might crash, or worse, silently corrupt other variables.
*   **Problem 2: Switch Case variable declaration**
    *   **Code:** `switch(x) { case 1: int y = 10; break; }`
    *   **The Trap:** You cannot declare variables inside a case unless you wrap them in `{}` block.
    *   **Output:** Compile Error (Jump to case label crosses initialization).

**📝 Assignment:**
*   **Write a program** that uses a `while` loop to print numbers from 1 to 10. Inside the loop, use `if` to skip the number 5 (`continue`) and stop at 8 (`break`).

---

## Session 5: Functions

### 1. Call by Value vs Reference
**Detailed Explanation:**
*   **Call by Value:** `void fun(int x)`. Copy is made. Original unchanged.
*   **Call by Address (Pointer):** `void fun(int* x)`. Pass address. Use `*x` to modify.
*   **Call by Reference (C++ Only):** `void fun(int& x)`. Alias. Looks like value, behaves like pointer. No copy made.

**💡 Why Inline Functions?**
*   **Why:** `inline int add(a,b) { return a+b; }`. The compiler replaces the function call with the actual code body. Saves overhead of function call (stack push/pop).
*   **Trade-off:** Increases binary size (Code Bloat).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Returning Reference to Local**
    *   **Code:** `int& fun() { int x=10; return x; }`
    *   **The Trap:** `x` is destroyed when function ends. You return a reference to dead memory (Dangling Reference).
    *   **Output:** Undefined Behavior / Crash.
*   **Problem 2: Default Arguments**
    *   **Code:** `void fun(int a=1, int b);`
    *   **The Trap:** Default arguments must be from Right to Left.
    *   **Output:** Compile Error. Correct: `void fun(int b, int a=1);`.

**📝 Assignment:**
*   **Write a program** with a function `swap(int &a, int &b)` that accepts two integers by **Reference** and swaps their values. Verify the swap in `main`.

---

## Sessions 6 & 7: Pointers & Memory Management

### 1. Pointers
**Detailed Explanation:**
A variable that stores the memory address of another variable.
*   `int* p = &x;` (p holds address of x).
*   `*p` (Dereference: Go to address and get value).
*   **this pointer:** Hidden pointer passed to all non-static member functions. Points to the object invoking the function.

**📝 Assignment:**
*   **Write a program** that creates an integer `x = 10`. Create a pointer `p` pointing to `x`. Change the value of `x` to `20` using only the pointer `p` (dereferencing).


### 2. New & Delete (Dynamic Memory)
**Detailed Explanation:**
*   **Stack:** Automatic memory. Fast. Small.
*   **Heap:** Dynamic memory. Large. Manually managed.
*   `int* p = new int;` (Allocate on Heap).
*   `delete p;` (Free memory).

**💡 New vs Malloc?**
*   **New:** Operator. Calls **Constructor**. Type-safe. Returns exact type pointer.
*   **Malloc:** Function. Does NOT call Constructor. Returns `void*`.

**⚠️ Interview Trap:**
*   **Q:** What happens if you forget `delete`?
*   **A:** **Memory Leak.** The memory remains occupied until the program terminates. If inside a loop, you will run out of RAM (OOM).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Double Free**
    *   **Code:** `int* p = new int; delete p; delete p;`
    *   **The Trap:** Deleting memory that is already freed.
    *   **Output:** Runtime Crash (Segmentation Fault).
*   **Problem 2: Array Deletion**
    *   **Code:** `int* arr = new int[10]; delete arr;`
    *   **The Trap:** used `delete` instead of `delete[]`. Only the first element might be destructed.
    *   **Output:** Undefined Behavior / Partial Leak. *Always match `new[]` with `delete[]`.*

**📝 Assignment:**
*   **Write a program** that asks the user for a size `N`. Dynamically allocate an array of size `N` using `new`. Fill it with loop counters, print it, and then free the memory using `delete[]`.

---

## Session 8: OOP Concepts

### 1. Class & Objects
**Detailed Explanation:**
*   **Class:** Blueprint.
*   **Object:** Instance.
*   **Access Specifiers:**
    *   `private`: Only class members can access. (Default in class).
    *   `public`: Everyone can access.
    *   `protected`: Inherited classes can access.

**⚠️ Interview Trap:**
*   **Q:** What is the size of an empty class?
*   **A:** **1 Byte.** (Not 0). Every object must have a unique address in memory, so it needs at least 1 byte.

**📝 Assignment:**
*   **Write a program** defining a class `Book` with `title` (private) and `price` (public). Try accessing `title` directly in `main` (observe error) and then access `price` successfully.

---

## Session 9: Constructors & Destructors

### 1. Constructor Types
**Detailed Explanation:**
*   **Default:** No args.
*   **Parameterized:** With args.
*   **Copy Constructor:** `ClassName(const ClassName &obj)`. Creates a new object as a copy of existing one.

**💡 Why Copy Constructor takes reference (`&`)?**
*   **Why:** If it took value (`ClassName obj`), it would call the copy constructor to make that copy... which calls the copy constructor... Infinite Recursion.

**📝 Assignment:**
*   **Write a program** with a class `Point` having a Copy Constructor. Create `Point p1(10, 20)`. Create `Point p2 = p1;`. Print both to confirm they are identical.

### 2. Destructor
**Detailed Explanation:**
*   `~ClassName()`. Called automatically when object acts out of scope or is deleted. Used to release resources (close files, delete pointers).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Shallow Copy Trap**
    *   **Code:** Class has `int* ptr`. Default copy constructor copies the *pointer*, not the data.
    *   **The Trap:** Both objects point to SAME memory. When one is destroyed, it deletes the memory. The specific object has a dangling pointer. Double free crash follows.
    *   **Fix:** Implement **Deep Copy** constructor (allocate new memory and copy value).
*   **Problem 2: Private Destructor**
    *   **Code:** Make destructor private. `~A() {}`
    *   **The Trap:** You cannot create objects on Stack `A obj;` because compiler can't call destructor when it goes out of scope.
    *   **Output:** Compile Error. (You can only create on Heap and use a friend/member function to delete).

**📝 Assignment:**
*   **Write a program** with a class `Demo` whose Destructor prints "Destroyed". Create an object inside a generic `{ ... }` block scope in `main`. Run it to see the message printed when the scope ends.

---
*(End of Part 1)*
