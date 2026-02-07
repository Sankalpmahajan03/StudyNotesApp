# Detailed C++ Programming Notes - Part 2 (Sessions 10-18)

This document covers the advanced half of your C++ syllabus, focusing on Polymorphism, Templates, STL, and Files.

---

## Session 10: Inheritance

### 1. Types of Inheritance
**Detailed Explanation:**
*   **Single:** A -> B.
*   **Multiple:** A, B -> C. (Supported in C++, unlike Java).
*   **Multilevel:** A -> B -> C.
*   **Hierarchical:** A -> B, A -> C.
*   **Hybrid:** Combination (Diamond Problem).

**💡 Why Virtual Base Class?**
*   **Why:** Solves the **Diamond Problem**. If `D` inherits from both `B` and `C`, and both `B` and `C` inherit from `A`. Without `virtual`, `D` will have TWO copies of `A`. `virtual public A` ensures only ONE copy exists.

**⚠️ Interview Trap:**
*   **Q:** Can a Derived class access Private members of Base class?
*   **A:** **No.** Private is strictly private. Use `protected` if you want children to access it but not the outside world.

### 2. Constructor Order
**Detailed Explanation:**
*   **Construction:** Base class -> Derived class.
*   **Destruction:** Derived class -> Base class.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Initialization List Order**
    *   **Code:** `Derived(int x) : y(x), Base(x)` where `Base` is base class.
    *   **The Trap:** Order depends on declaration, not the list. Base is always initialized first.
    *   **Output:** Base constructor runs, then member `y`.
*   **Problem 2: Private Inheritance**
    *   **Code:** `class B : private A {};`
    *   **The Trap:** Default inheritance for `class` is private. Public members of A become PRIVATE in B. You can't access `b.a_method()`.
    *   **Output:** Compile Error (Inaccessible). Use `public A`.

**📝 Assignment:**
*   **Write a program** demonstrating Single Inheritance. Create class `Animal` (method `eat`) and class `Dog` (method `bark`) that inherits `Animal`. Create a `Dog` object and call both methods.

---

## Session 11 & 12: Polymorphism & Virtual Functions

### 1. Compile-Time vs Run-Time
**Detailed Explanation:**
*   **Compile-Time (Static):** Function Overloading, Operator Overloading. Resolved by compiler.
*   **Run-Time (Dynamic):** Virtual Functions. Resolved by vtable (Virtual Table) at runtime.

### 2. Virtual Functions
**Detailed Explanation:**
*   `virtual void show()`.
*   **Pure Virtual Function:** `virtual void show() = 0;`. Makes the class **Abstract**. You cannot instantiate it. Derived classes MUST override it.
*   **Interface:** A class with only pure virtual functions (C++ doesn't have `interface` keyword like Java, we use abstract classes).

**⚠️ Interview Trap:**
*   **Q:** Can a Constructor be Virtual?
*   **A:** **No.** You need an object to call a virtual function (via vptr), but the object is not fully created yet during construction.
*   **Q:** Can a Destructor be Virtual?
*   **A:** **YES. Always make Base Class Destructor Virtual.** Otherwise, `delete basePtr` will only call Base destructor, leaking Derived resources.

**🧠 Predict the Output:**
```cpp
class Base {
public:
    virtual void show() { cout << "Base"; }
};
class Derived : public Base {
public:
    void show() { cout << "Derived"; }
};
Base* b = new Derived();
b->show();
```
*   **Answer:** `Derived`. (Runtime Polymorphism).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Slicing Object**
    *   **Code:** `Base b = Derived();` (Value, not pointer).
    *   **The Trap:** The Derived part is "sliced off". Only the Base part is copied. `b.show()` calls Base version.
    *   **Output:** Base function called. Data loss.
*   **Problem 2: Default Arguments in Virtual Function**
    *   **Code:** Base: `fun(int i=10)`. Derived: `fun(int i=20)`. Call `b->fun()`.
    *   **The Trap:** Default arguments are substituted at **Compile Time** based on the static type (Base). The function body is chosen at **Runtime**.
    *   **Output:** Derived function called with Base default value (10)!

**📝 Assignment:**
*   **Write a program** with a Base class having a `virtual` function `show()`. Override it in a Derived class. Create a pointer of type `Base*` pointing to a `new Derived()`. Call `show()` to see Runtime Polymorphism in action.

---

## Session 13: Exception Handling

### 1. Flow
**Detailed Explanation:**
`try`, `catch`, `throw`.
*   **Stack Unwinding:** When exception is thrown, destructors of all local objects are called automatically as the stack unrolls. This is RAII (Resource Acquisition Is Initialization).

**⚠️ Interview Trap:**
*   **Q:** What happens if an exception is thrown inside a Destructor?
*   **A:** If another exception is already active (stack unwinding), **`std::terminate()` is called usually crashing the program**. *Never throw from a destructor.*

**📝 Assignment:**
*   **Write a program** that asks for two numbers. Divide them. If the denominator is 0, `throw` a string exception "Division by Zero". Catch it in a `catch` block and print the error message.

---

## Session 14 & 15: I/O and Files

### 1. Streams
**Detailed Explanation:**
*   `iostream` (console), `fstream` (files).
*   `cin >> x;` (Extraction). `cout << x;` (Insertion).
*   **Manipulators:** `endl`, `setw`, `setprecision`.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Mixing C and C++ I/O**
    *   **Code:** `cout << "Hi"; printf("%d", 10);`
    *   **The Trap:** Sync issues. Output might be interleaved randomly.
    *   **Fix:** `ios::sync_with_stdio(false)` disables sync for speed, but don't mix them then.
*   **Problem 2: File Open Failure**
    *   **Code:** `ofstream f("a.txt"); f << "Hi";` without checking `is_open()`.
    *   **The Trap:** If disk is full or permission denied, write fails silently or crashes later.

**📝 Assignment:**
*   **Write a program** that creates an `ofstream` to write "Hello File" to `data.txt`. Then use `ifstream` to open that file, read the string back, and print it.

---

## Session 16: Templates (Generics)

### 1. Generic Programming
**Detailed Explanation:**
*   **Function Template:** `template <typename T> T add(T a, T b)`.
*   **Class Template:** `template <class T> class Box`.
*   Compiler generates a *separate* version of the function/class for EACH type used (Int version, Float version...).

**💡 Why Templates vs Void*?**
*   **Why:** Type Safety. `void*` requires risky casting. Templates are checked at compile time.
*   **Trade-off:** Longer compile times and larger binary size (Code Bloat).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Template Implementation in .cpp**
    *   **Code:** Declare in .h, Define in .cpp.
    *   **The Trap:** Linker Error. Templates must be visible to the compiler at the point of instantiation.
    *   **Fix:** Put implementation in header file (`.hpp`) or include .cpp at end of .h.

**📝 Assignment:**
*   **Write a program** with a Template function `myMax<T>(T a, T b)` that returns the larger of two values. Test it with Integers (`10, 20`) and Characters (`'A', 'Z'`).

---

## Sessions 17 & 18: STL (Standard Template Library)

### 1. Components
**Detailed Explanation:**
1.  **Containers:** Vector, List, Map, Set.
2.  **Algorithms:** Sort, Find, BinarySearch.
3.  **Iterators:** Bridge between containers and algorithms.

**💡 Vector vs List in C++**
*   **Vector:** Dynamic Array. Contiguous memory. Fast access. Cache friendly.
*   **List:** Doubly Linked List. Scattered memory. Slow traversal.

**⚠️ Interview Trap:**
*   **Q:** Does `vector::push_back` invalidate iterators?
*   **A:** **Yes.** If the vector resizes (reallocates), all pointers/iterators to elements become invalid (dangling).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Removing from Vector Loop**
    *   **Code:** `for(auto it = v.begin(); it != v.end(); ++it) { if(*it == 5) v.erase(it); }`
    *   **The Trap:** `erase(it)` invalidates `it`. Start of next loop `++it` crashes or skips.
    *   **Fix:** `it = v.erase(it);` (erase returns next valid iterator).
*   **Problem 2: Map [] Operator**
    *   **Code:** `cout << map["missing_key"];`
    *   **The Trap:** Accessing a key that doesn't exist **INSERTs** it with default value (0).
    *   **Fix:** Use `map.find("key")` to check existence first.

**📝 Assignment:**
*   **Write a program** using `std::vector<int>`. Add 5 random numbers. Use `std::sort` to sort them. Print the sorted vector using an Iterator.

---
**End of Detailed Notes Part 2.**
