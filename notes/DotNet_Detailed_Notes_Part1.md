# Detailed Microsoft .NET Technologies Notes - Part 1 (Sessions 1-12)

This document covers the **Core C#** and **.NET Internals** portion of your syllabus, focusing on the CLR, OOP, and Advanced C# features like LINQ and Async/Await.

---

## Session 1 & 2: .NET Framework Internals

### 1. Execution Model
**Detailed Explanation:**
1.  **C# Code** -> Compiled by Roslyn -> **MSIL (Microsoft Intermediate Language)** (Assembly .dll/.exe).
2.  **Runtime (Run)** -> **CLR (Common Language Runtime)** loads MSIL.
3.  **JIT (Just-In-Time) Compiler** -> Converts MSIL to **Native Machine Code** (0s and 1s) for the specific CPU.
4.  **Execution** -> CPU runs the code.

**💡 Managed vs Unmanaged Code**
*   **Managed:** Executed by CLR (C#, VB.NET). Has Garbage Collection & Type Safety.
*   **Unmanaged:** Executed directly by OS (C, C++). Manual memory management.

**⚠️ Interview Trap:**
*   **Q:** Does the JIT compiler compile the entire program at startup?
*   **A:** **No.** It compiles method-by-method *on demand* (when called for the first time). This reduces startup time.

**📝 Assignment:**
*   **Write a C# program** "Hello World". Compile it using the command line compiler (`csc Hello.cs` or `dotnet build`) to generate the `.exe` or `.dll`. Run it.

---

## Session 3-6: C# OOP & Type System

### 1. Value Type vs Reference Type
**Detailed Explanation:**
*   **Value Type (Struct, Enum, int, double):** Stored on **Stack** (usually). Holds actual data.
*   **Reference Type (Class, String, Array):** Stored on **Heap**. Stack holds a pointer to the heap address.

**🧠 Predict the Output:**
```csharp
struct Point { public int x, y; }
class PointC { public int x, y; }

Point p1 = new Point(); p1.x = 10;
Point p2 = p1; // Copy Value
p2.x = 20;

PointC c1 = new PointC(); c1.x = 10;
PointC c2 = c1; // Copy Reference
c2.x = 20;

Console.WriteLine($"{p1.x} {c1.x}");
```
*   **Answer:** `10 20`.
    *   Struct `p2` is a copy; changing `p2` doesn't affect `p1`.
    *   Class `c2` is a reference; changing `c2` affects `c1` (same object).

**📝 Assignment:**
*   **Write a program** that defines a `struct` named `Point` and a `class` named `Coordinate`. Create instances of both, assign them to new variables, modify the new variables, and print the originals to observe the difference between Value Types and Reference Types.

### 2. Properties & Indexers
**Detailed Explanation:**
*   **Auto-Property:** `public int Age { get; set; }`
*   **Indexer:** Allows object to be indexed like an array. `this[int index]`.

**⚔️ C# Challenge Set (Trap-Based):**
*   **Problem 1: Virtual vs New**
    *   **Code:** Base `virtual void Fun()`. Derived `new void Fun()`.
    *   **The Trap:** `new` hides the member instead of overriding it. If accessed via Base pointer `Base b = new Derived()`, it calls **Base** version, not Derived.
    *   **Fix:** Use `override` for polymorphism.
*   **Problem 2: String Immutability**
    *   **Code:** `string s = "Hello"; s.ToUpper(); Console.WriteLine(s);`
    *   **The Trap:** Strings are immutable. `ToUpper()` returns a *new* string. It doesn't change `s`.
    *   **Output:** "Hello" (lower case). Correct: `s = s.ToUpper();`.

**📝 Assignment:**
*   **Write a program** with a Base class `Animal` (`virtual void Speak()`) and a Derived class `Dog` (`override void Speak()`). Also add a method `new void Jump()` in `Dog`. Create a `Dog` object but hold it in an `Animal` variable. Call both methods to see which one gets executed.

---

## Session 8: Delegates & Events

### 1. Delegates
**Detailed Explanation:**
A Type-safe function pointer.
*   **Multicast Delegate:** Can hold references to specific methods. `d += Method2;`
*   **Func/Action/Predicate:**
    *   `Action`: Returns void.
    *   `Func`: Returns value.
    *   `Predicate`: Returns bool.

**⚠️ Interview Trap:**
*   **Q:** What happens if one method in a Multicast Delegate throws an exception?
*   **A:** The invocation chain stops immediately. Subsequent methods are NOT called. The exception propagates up.

**📝 Assignment:**
*   **Write a program** that defines a delegate `Operation`. Create two methods `Add` and `Multiply`. Use a **Multicast Delegate** to call both methods with a single delegate invocation.

---

## Session 10: LINQ (Language Integrated Query)

### 1. Deferred Execution
**Detailed Explanation:**
LINQ queries are not executed when defined, but when **iterated** (foreach, ToList, Count).
*   **Benefit:** Optimizes query chain.
*   **Trap:** If data changes between definition and iteration, you get new data.

**⚔️ LINQ Challenge Set (Trap-Based):**
*   **Problem 1: Multiple Enumeration**
    *   **Code:** `var q = db.Users.Where(...); if(q.Count() > 0) { foreach(var u in q)... }`
    *   **The Trap:** `Count()` runs the query. `foreach` runs the query *again*. Two DB calls.
    *   **Fix:** `var list = q.ToList();` (Materialize once).

**📝 Assignment:**
*   **Write a program** that creates a List of Integers `1 to 10`. Use **LINQ** to find:
    1.  Even numbers.
    2.  Squares of all numbers.
    3.  Sum of all numbers.
    Print the results.

---

## Session 12: Threading & Async/Await

### 1. Async/Await
**Detailed Explanation:**
Syntactic sugar for TPL (Task Parallel Library).
*   `async`: Enables `await` keyword.
*   `await`: Pauses the method (returns control to caller) until the Task completes. DOES NOT BLOCK THE THREAD.

**⚠️ Interview Trap:**
*   **Q:** Does `async` create a new thread?
*   **A:** **No.** It runs on the current synchronization context. It only frees the thread during I/O operations (like HTTP call). Use `Task.Run` to offload CPU work to a background thread.

**⚔️ Async Challenge Set (Trap-Based):**
*   **Problem 1: Async Void**
    *   **Code:** `async void MyMethod()`
    *   **The Trap:** If it crashes, the exception cannot be caught by the caller. It crashes the process.
    *   **Fix:** Always return `async Task`, except for Event Handlers.
*   **Problem 2: .Result / .Wait()**
    *   **Code:** `MyAsyncMethod().Result`
    *   **The Trap:** Blocks the thread. Can cause **Deadlocks** in ASP.NET / UI apps (Context waits for thread, thread waits for Task).
    *   **Fix:** Always use `await`.

**📝 Assignment:**
*   **Write a program** with an `async` method `DownloadFakeData()` that uses `await Task.Delay(2000)` to simulate a 2-second download. Call it from `Main` and print "Download Complete" after it finishes.

---
*(End of Part 1)*
