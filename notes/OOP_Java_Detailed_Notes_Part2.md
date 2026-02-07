# Detailed Object Oriented Programming with Java - Part 2 (Sessions 16-30)

This document continues from Part 1, covering advanced Java concepts, IO, Collections, and Multithreading, enhanced with **Interview Traps**, **Alternatives**, **"What If" Scenarios**, and **"Predict the Output" Challenges**.

---

## Session 17: IO Streams (Input/Output)

### 1. Byte Streams vs Character Streams
**Detailed Explanation:**
Java's I/O flows are divided into two distinct hierarchies based on what they handle:
*   **Byte Streams (`InputStream`, `OutputStream`):**
    *   Basic unit: 8-bit bytes.
    *   Used for: Binary data like Images, Audio, Videos, or executable files.
    *   Core classes: `FileInputStream`, `FileOutputStream`.
    *   *Mechanism:* Reads/writes raw binary data directly from the source.
*   **Character Streams (`Reader`, `Writer`):**
    *   Basic unit: 16-bit Unicode characters.
    *   Used for: Text files (`.txt`, `.xml`, `.json`, `.java`).
    *   Core classes: `FileReader`, `FileWriter`, `BufferedReader`, `PrintWriter`.
    *   *Mechanism:* Automatically handles character encoding (interpreting bytes as letters based on UTF-8, ASCII, etc.).

**💡 Why do we need Character Streams? Can't we just use Bytes?**
*   **Why:** Encoding. If you read a UTF-8 file (like generic text) using Byte Stream, you get raw numbers. If a character uses 2 bytes (like '€' or generic Emoji), reading 1 byte at a time splits it in half and prints garbage ``. Character streams handle this re-assembly automatically.
*   **Efficiency:** `BufferedReader` and `BufferedInputStream` use an internal memory buffer (array) to read chunk by chunk, which is 1000x faster than reading byte-by-byte from the physical disk mechanism.

**⚠️ Interview Trap:**
*   **Q:** Does `System.out.println()` use a Byte Stream or Character Stream?
*   **A:** It creates a `PrintStream`, which is technically a **Byte Stream** bridge that has features of character streams (like `println` for text). It flushes automatically.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Stream Closing Trap**
    *   **Code:** `FileOutputStream fos = new FileOutputStream("a.txt"); fos.write(65); // No close()`
    *   **The Trap:** Stream is not closed. Data might sit in the memory buffer and never be written to the physical disk. Also, the OS file handle remains locked, preventing other apps from deleting/moving the file.
    *   **Output:** File might be empty (0 bytes) or locked by the OS. *Always close streams in a finally block or try-with-resources!*
*   **Problem 2: Reading End of File**
    *   **Code:** `int data = fis.read(); while(data != 0) { ... }`
    *   **The Trap:** `read()` returns `-1` at EOF (End of File), not `0`. Byte `0` is a valid binary value (NUL).
    *   **Output:** Infinite loop (if byte 0 exists) or incorrect logic.

**📝 Assignment:**
*   **Write a program** that reads a text file line by line using `BufferedReader` and prints the content to the console. Ensure you close the stream using a try-with-resources block.

### 2. Serialization
**Detailed Explanation:**
*   **Definition:** The process of converting the state of an object (its instance variables) into a byte stream. This allows you to save the object to a file, database, or send it over a network.
*   **Deserialization:** The reverse process (Bytes -> Object).
*   **Marker Interface:** You must implement `java.io.Serializable`. It has NO methods. It just "marks" the class as allowed for serialization.
*   **transient keyword:** If you mark a variable as `transient`, serialization ignores it. It won't be saved. Used for passwords or derived data.

**⚠️ Interview Trap:**
*   **Q:** What is `serialVersionUID`?
*   **A:** A unique version ID for the class. If you serialize an object, then change the class code (add a field), and try to deserialize, Java checks this ID. If they don't match, it throws `InvalidClassException`.
*   **Q:** Can you serialize `static` variables?
*   **A:** **NO.** Static variables belong to the Class, not the Object. Serialization only saves Object state (Instance variables). When you deserialize, the static variable will just have whatever value the current class has in memory.

**🧠 Predict the Output:**
```java
class A implements Serializable {
    int x = 10;
    static int y = 20;
    transient int z = 30;
}
// Serialize object of A, change y=99, then De-serialize.
// What are values of x, y, z?
```
*   **Answer:**
    *   `x = 10` (Normal serialization: restored correctly).
    *   `y = 99` (Static variables are NOT serialized. The deserialized object looks at the *current* class value, which is 99).
    *   `z = 0` (Transient variables are skipped. Upon deserialization, it gets the default value for int, which is 0).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Not Serializable Trap**
    *   **Code:** `class A implements Serializable { B b = new B(); } class B {} // Serialize A`
    *   **The Trap:** A is Serializable, but it contains field B which is NOT. The entire object graph must be serializable.
    *   **Output:** `java.io.NotSerializableException: B`. You must make B serializable too, or mark `b` as transient.
*   **Problem 2: Constructor Call in Deserialization**
    *   **Code:** Add a print statement in A's constructor. Deserialize A from a file.
    *   **The Trap:** Deserialization does NOT call the constructor. It magically reconstructs the object from bytes using Unsafe reflection mechanics.
    *   **Output:** The print statement inside the constructor will NOT be executed.

**📝 Assignment:**
*   **Write a program** that creates a `Person` class (implementing `Serializable`). Create an object, serialize it to a file named `person.ser`, and then deserialize it back to a new object. Print the object's name.

---

## Session 19-22: Collections Framework (Lists)

### 1. ArrayList vs LinkedList
**Detailed Explanation:**
The Collection Framework is a unified architecture for representing and manipulating groups of objects.
*   **List Interface:** Ordered collection (sequence). Allows duplicates.
    *   **ArrayList:** Resizable-array implementation.
        *   *Access:* Fast O(1) random access (`get(5)`).
        *   *Modification:* Slow O(n) insertions/deletions (needs to shift elements).
    *   **LinkedList:** Doubly-linked list implementation.
        *   *Access:* Slow O(n) sequential access (must traverse from head).
        *   *Modification:* Fast O(1) insertions/deletions (just change pointers).
    *   **Vector:** Like ArrayList but synchronized (Thread-safe). Slower. (Legacy, avoid use).

**💡 Why use `ArrayList` as the default?**
*   **Why:** Modern CPUs love contiguous memory (Arrays). It allows **Cache Locality**. The CPU can fetch a chunk of the array at once. LinkedList nodes are scattered in memory (Heap), causing "Cache Misses".
*   **Trade-off:** Use LinkedList only if you are adding/removing from the *middle* of the list millions of times.

**⚠️ Interview Trap:**
*   **Q:** How does ArrayList resize?
*   **A:** When it gets full, it creates a *new* internal array of size **1.5x (50% growth)**, copies all old elements to the new array, and throws away the old one. This is an O(n) operation.

**🧠 Predict the Output:**
```java
List<String> list = new ArrayList<>();
list.add("A"); list.add("B"); list.add("C");
for(String s : list) {
    if(s.equals("B")) list.remove(s);
}
```
*   **Answer:** `ConcurrentModificationException`.
    *   *Why?* The enhanced for-loop uses an Iterator internally. If you modify the list structure (`remove(s)`) directly using the list method while the iterator is walking, the iterator detects a mismatch in expected modifications and crashes to prevent corruption.
    *   *Fix:* Use `Iterator.remove()`.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Arrays.asList() Trap**
    *   **Code:** `List<String> list = Arrays.asList("A", "B"); list.add("C");`
    *   **The Trap:** `Arrays.asList` returns a special inner class `ArrayList` (not `java.util.ArrayList`) that is backed by the original array. Arrays cannot resize.
    *   **Output:** `UnsupportedOperationException`.
*   **Problem 2: SubList modification**
    *   **Code:** `List<String> sub = list.subList(0, 1); sub.add("X"); System.out.println(list.size());`
    *   **The Trap:** Sublist is NOT a copy. It is a *view* window into the original list. Modifying the view modifies the original.
    *   **Output:** List size increases by 1.

**📝 Assignment:**
*   **Write a program** that creates an `ArrayList` of Strings. Add 5 names. Use `.remove()` to remove one name and `.contains()` to check for another. Print the final list.

### 2. Comparable vs Comparator
**Detailed Explanation:**
*   **Comparable (java.lang):** "Natural" ordering.
    *   Modifies the class itself. `class Student implements Comparable`.
    *   Method: `compareTo(Object o)`.
    *   Example: Strings are naturally sorted alphabetically.
*   **Comparator (java.util):** "Custom" ordering.
    *   Separate class/lambda. Doesn't touch original class code.
    *   Method: `compare(Object o1, Object o2)`.
    *   Example: Sort Students by Name, then by ID, then by Grade.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: CompareTo Contract**
    *   **Code:** `compareTo(Object o) { return 0; }` (Always return 0).
    *   **The Trap:** If you return 0, TreeSet considers two objects "Equal". Since Sets don't allow duplicates, it will reject new additions.
    *   **Output:** TreeSet will only store 1 element, even if you add 100 different objects.
*   **Problem 2: Subtracting Integers in Compare**
    *   **Code:** `return this.val - other.val;`
    *   **The Trap:** Integer Overflow. If `val` is -2 billion and `other` is +2 billion, subtraction (-2B - 2B) results in -4B, which overflows to a *positive* number (wrap around).
    *   **Output:** The sort order is completely broken for disjoint large numbers. *Correction:* Use `Integer.compare(this.val, other.val)`.

**📝 Assignment:**
*   **Write a program** to sort a list of `Student` objects (id, name, marks). First, make `Student` implement `Comparable` to sort by ID. Then, create a custom `Comparator` to sort them by Marks.

---

## Session 23-26: Sets and Maps

### 1. Set Interface (Uniqueness)
**Detailed Explanation:**
*   **Set:** A collection that contains no duplicate elements.
    *   **HashSet:** Uses Hash Table. Order is unpredictable (random-looking). O(1) performance.
    *   **LinkedHashSet:** Uses Hash Table + Linked List. Preserves insertion order. Slightly slower.
    *   **TreeSet:** Uses Red-Black Tree. Elements are Sorted (Natural or Comparator). O(log n).

**⚠️ Interview Trap:**
*   **Q:** What happens if I add a duplicate element to a HashSet?
*   **A:** The `add()` method returns `false`. It does NOT throw an exception. It simply ignores the request.

**🧠 Predict the Output:**
```java
Set<String> s = new HashSet<>();
s.add("Java");
s.add("Java");
System.out.println(s.size());
```
*   **Answer:** `1`. (Duplicates validly ignored).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Mutable Element in TreeSet**
    *   **Code:** Add `Student(id=10)` to TreeSet (sorted by ID). Then inside code, `student.id = 5`.
    *   **The Trap:** The Tree sorts elements based on ID *at insertion time*. If you change the ID later, the tree is unaware. The element is now in the "wrong branch" of the tree.
    *   **Output:** `contains(student)` might return false even though the object is strictly inside the set. The set is corrupted.
*   **Problem 2: HashCode without Equals**
    *   **Code:** Override `hashCode` but not `equals`. Add duplicate objects to HashSet.
    *   **The Trap:** HashSet first checks `hashCode`. If match, it calls `equals`. If you don't override `equals`, it defaults to memory address comparison. Two generic objects are "different" in memory.
    *   **Output:** Duplicates are stored. Uniqueness Broken.

**📝 Assignment:**
*   **Write a program** that creates a `HashSet` of Integers. Add the numbers 1, 2, 3, and then try adding 1 again. Print the set to confirm duplicates are ignored.

### 2. Map Interface (Internal Working)
**Detailed Explanation:**
A Map stores Key-Value pairs. Keys must be unique.
*   **HashMap Internal Working:**
    1.  Calculates `key.hashCode()`.
    2.  Uses hash to find the "Bucket" index (index = hash % arraySize).
    3.  If bucket is empty, puts Node there.
    4.  If bucket is full (**Collision**), it checks `key.equals()` with existing nodes.
        *   If true: Updates value.
        *   If false: Appends new Node to the Linked List (chaining) in that bucket.
    *   *Java 8 Improvement:* If the chain gets too long (8+ items), it converts the Linked List to a Balanced Tree (Red-Black tree) for speed (O(log n)).

**⚠️ Interview Trap:**
*   **Q:** How does HashMap handle collisions?
*   **A:** **Chaining.** It uses a Linked List (or Tree) in the bucket to store multiple entries sharing the same hash index.

**🧠 Predict the Output (Mutable Keys - The Danger Zone):**
```java
class Key { 
    int id; 
    Key(int id) { this.id = id; }
    public int hashCode() { return id; }
}

Map<Key, String> map = new HashMap<>();
Key k = new Key(1);
map.put(k, "Data");
k.id = 2; // Mutating the key!
System.out.println(map.get(k));
```
*   **Answer:** `null`.
    *   *Why?* The key is stored in bucket 1 (hash=1). When we search `map.get(k)`, `k.id` is now 2, so the map calculates hash=2. It looks in bucket 2. It finds nothing. The data is effectively lost because we changed the key while it was inside the map! **NEVER use mutable keys.**

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: The Null Key Trap**
    *   **Code:** `map.put(null, "A"); map.put(null, "B"); System.out.println(map.size());`
    *   **The Trap:** HashMap explicitly allows **one** null key. It treats it as a special bucket (index 0). `HashTable` does NOT allow nulls.
    *   **Output:** Size is 1. Value is "B" (Overwritten).
*   **Problem 2: Iterating Trap**
    *   **Code:** `for(String val : map.values()) { map.remove(key); }`
    *   **The Trap:** Modifying Map while iterating over its views (keySet, values).
    *   **Output:** `ConcurrentModificationException`.

**📝 Assignment:**
*   **Write a program** that stores Country-Capital pairs in a `HashMap`. Add 3 pairs. Ask the user for a Country name and print the corresponding Capital.

---

## Session 27-29: Multithreading

### 1. Creating Threads
**Detailed Explanation:**
Multithreading enables concurrent execution of two or more parts of a program.
*   **Ways to create:**
    1.  **Extend `Thread` class:** `class MyThread extends Thread`. Limited (cannot extend other classes).
    2.  **Implement `Runnable` interface:** `class Task implements Runnable`. Better (flexible, lightweight).
*   **Lifecycle:** New -> Runnable -> Running -> Blocked/Waiting -> Terminated.

**⚠️ Interview Trap:**
*   **Q:** What happens if you call `run()` directly instead of `start()`?
*   **A:** It effectively executes the `run` method in the **current thread** (like a normal function call). No new thread is created. No multitasking happens. You MUST call `start()` to instruct the OS to provision a new thread.

**🧠 Predict the Output:**
```java
public class Test extends Thread {
    public void run() { System.out.print("Run "); }
    public static void main(String[] args) {
        Test t = new Test();
        t.run();  // A
        t.start(); // B
    }
}
```
*   **Answer:** `Run Run`.
    *   Line A simply calls the method `run()` (Synchronous).
    *   Line B starts a new thread which calls `run()` (Asynchronous). The output might be "Run Run" or interleaved, but both happen.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Daemon Thread Trap**
    *   **Code:** `t.setDaemon(true); t.start(); // Main thread ends immediately`
    *   **The Trap:** Daemon threads (background helpers like GC) depend on User threads. If all User threads (like main) finish, the JVM kills all Daemon threads instantly, even if they are halfway through a job.
    *   **Output:** The thread terminates instantly, possibly before printing anything.
*   **Problem 2: Thread Restart Trap**
    *   **Code:** `t.start(); t.start();`
    *   **The Trap:** A thread lifecycle is one-way. Once dead, it cannot be restarted.
    *   **Output:** `IllegalThreadStateException`.

**📝 Assignment:**
*   **Write a program** that creates two threads by extending the `Thread` class. Make one thread print even numbers (2, 4, 6...) and the other print odd numbers (1, 3, 5...). Start both.

### 2. Synchronization
**Detailed Explanation:**
*   **Race Condition:** When multiple threads access shared data simultaneously, leading to data corruption (e.g., both read X=10, both add 1, write X=11. Should be 12).
*   **Synchronization:** Mechanism to ensure only one thread accesses the resource at a time.
    *   `synchronized` method: Locks the whole object (`this`).
    *   `synchronized` block: Locks a specific object. Better for performance (smaller scope).
    *   **Locks:** Every object in Java has an intrinsic lock (monitor).

**⚠️ Interview Trap:**
*   **Q:** Can a constructor be synchronized?
*   **A:** **NO.** Logic implies that only one thread creates an object at a time (since the reference doesn't exist yet to be shared).

**🧠 Predict the Output (Deadlock Risk):**
*   Scenario: Thread 1 locks A, wants B. Thread 2 locks B, wants A.
*   **Result:** Application freezes indefinitely (Deadlock). Both wait for each other forever.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Synchronizing on Boolean**
    *   **Code:** `Boolean lock = false; synchronized(lock) { ... }`
    *   **The Trap:** Boolean objects `Boolean.TRUE` and `Boolean.FALSE` are heavily cached constants in the JVM. If you lock on `Boolean.FALSE`, you might be locking the SAME object that a completely different library or class is using.
    *   **Output:** Unpredictable blocking/performance issues. Always lock on `new Object()`.
*   **Problem 2: Wait without Lock**
    *   **Code:** `class A { void m() { wait(); } }`
    *   **The Trap:** `wait()`, `notify()`, `notifyAll()` must ALWAYS be called from inside a synchronized context. You need to own the monitor to give it up.
    *   **Output:** `IllegalMonitorStateException`.

**📝 Assignment:**
*   **Write a program** illustrating a Race Condition. Create a shared `Counter` class. Have two threads increment it 1000 times each *without* synchronization (observe wrong result). Then add `synchronized` and fix it.

---

## Session 30: Generics & Reflection

### 1. Generics
**Detailed Explanation:**
*   **Generics:** Allow types (classes/interfaces) to be parameters (`List<String>`).
*   **Benefits:**
    1.  **Type Safety:** Catches errors at compile time (adding Int to String list).
    2.  **No Casting:** Removess need for manual `(String)` casting on retrieval.
*   **Type Erasure:** To maintain backward compatibility, Java removes all generic info during compilation. `List<String>` becomes just raw `List` in the bytecode.

**⚠️ Interview Trap:**
*   **Q:** What is Type Erasure?
*   **A:** Generics define constraints at Compile-time. At Runtime, the JVM doesn't know about them. `List<String>` and `List<Integer>` are the exact same class (`ArrayList`) at runtime.

**🧠 Predict the Output:**
```java
List<String> Strings = new ArrayList<>();
List<Integer> Integers = new ArrayList<>();
System.out.println(Strings.getClass() == Integers.getClass());
```
*   **Answer:** `true`.
    *   *Why?* Because of **Type Erasure**. At runtime, both are instances of the raw class `java.util.ArrayList`.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Array of Generic**
    *   **Code:** `List<String>[] arr = new ArrayList<String>[10];`
    *   **The Trap:** Java specifically forbids creating arrays of generic types (because arrays are covariant and enforce types at runtime, while generics are erased).
    *   **Output:** Compile Error: "generic array creation".
*   **Problem 2: Wildcard Add Trap**
    *   **Code:** `List<? extends Number> list = new ArrayList<Integer>(); list.add(10);`
    *   **The Trap:** `? extends Number` means "A list of some unknown type that is a Number". It could be `List<Double>`. If we allowed adding an Integer to a potentially Double list, it would break type safety.
    *   **Output:** Compile Error. You can only read (get Number), not write, when using upper-bounded wildcards (`extends`).

**📝 Assignment:**
*   **Write a program** defining a Generic Class `Wrapper<T>`. Use it to create a `Wrapper<String>` and a `Wrapper<Integer>`. verify that it can hold both types in separate instances.

### 2. Reflection
**Detailed Explanation:**
*   **Reflection:** An API (`java.lang.reflect`) that allows a program to inspect/modify itself at runtime.
*   **Capabilities:**
    *   Inspect class name, methods, fields, constructors.
    *   Create objects dynamically (`Class.forName()`).
    *   Access private fields/methods (using `setAccessible(true)`).
*   **Use Cases:** IDEs (autocomplete), Debuggers, Frameworks (Spring DI, Hibernate).
*   **Drawbacks:** Slow performance, Security risks, Breaks OOP Encapsulation.

**Problem Statement:**
> Generic method `printArray`. Reflection to break encapsulation (access private field).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Performance Trap**
    *   **Code:** Loop 1 million times: Method call `obj.method()` vs Reflection `method.invoke(obj)`.
    *   **The Trap:** Reflection involves parsing metadata, security checking, and boxing arguments every single time.
    *   **Output:** Reflection is significantly (sometimes 10x-100x) slower than direct calls. Don't use it in performance-critical loops.
*   **Problem 2: Security Manager Trap**
    *   **Code:** `field.setAccessible(true)` in an Applet or restricted environment.
    *   **The Trap:** The JVM SecurityManager can forbid modifying access checks.
    *   **Output:** `AccessControlException` or `InaccessibleObjectException`.

**📝 Assignment:**
*   **Write a program** that uses Reflection to inspect the `String` class. Print the names of all declared methods in the `String` class to the console.

---
**End of Detailed Notes.**
