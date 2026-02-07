# Detailed Object Oriented Programming with Java - Part 1 (Sessions 1-15)

This document provides a deep-dive explanation of every concept in the first half of your syllabus, enhanced with **Interview Traps**, **Alternatives**, **"What If" Scenarios**, and **"Predict the Output" Challenges**.

---

## Session 1: Introduction to Java

### 1. Java Features & History
**Detailed Explanation:**
Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible.
*   **Simple:** It removes complex features like pointers, operator overloading, and multiple inheritance (for classes) found in C++. This makes it harder to shoot yourself in the foot.
*   **Object-Oriented:** Everything is an object (except primitive data types). It strictly follows OOP principles (Inheritance, Polymorphism, Encapsulation, Abstraction).
*   **Platform Independent (WORA):** "Write Once, Run Anywhere". When you compile Java, you get *bytecode* (.class file). This bytecode can run on *any* machine that has a Java Virtual Machine (JVM).
*   **Robust:** It has strong memory management (Garbage Collection) and exception handling mechanics.
*   **Secure:** Java code runs inside the JVM "sandbox", meaning it doesn't have direct access to system memory or resources unless explicitly allowed.

**💡 Why do we need Bytecode? Can't we compile to native code directly?**
*   **Why:** Bytecode is the secret sauce for portability. Using native code (like C/C++) makes the app platform-dependent (an .exe won't run on Linux).
*   **Alternative:** Native compilation (like Go or Rust). *Trade-off:* Faster start-up, but you must compile separate binaries for Windows, Mac, Linux.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: The FileName Trap**
    *   **Code:** Create a file named `Test.java`. Inside, write `public class Demo { public static void main(String[] args) {} }`. Compile it.
    *   **The Trap:** The public class name `Demo` does not match the file name `Test.java`. Java enforces that a public class must be in a file of the exact same name.
    *   **Output:** Compiler Error: "class Demo is public, should be declared in a file named Demo.java".
*   **Problem 2: The Main Method Signature**
    *   **Code:** `public void static main(String[] args) {}` (Swapped static/void, public/static is fine).
    *   **The Trap:** trying to run this. The JVM looks for a very specific signature `public static void main(String[] args)`. Changing the order of `static` and `void` confuses the parser or signature matcher.
    *   **Output:** Error: Main method not found in class, please define the main method as: `public static void main(String[] args)`.

**📝 Assignment:**
*   **Write a program** that prints "Hello World". Save it as `Test.java` but name the class `Demo` (public). Compile and observe the specific error message to verify the filename rule.

### 2. JVM Architecture
**Detailed Explanation:**
The JVM is the engine that drives Java code. It has three main subsystems:
1.  **Class Loader Subsystem:** Responsible for loading `.class` files into memory. It handles:
    *   *Loading:* Finding the binary representation of a class.
    *   *Linking:* Verifying the bytecode, allocating memory for static variables, and resolving symbolic references.
    *   *Initialization:* Executing static blocks and assigning static variables.
2.  **Runtime Data Areas (Memory):**
    *   **Method Area:** Stores class structures (metadata, constants, static variables). Shared among all threads.
    *   **Heap Area:** The runtime data area from which memory for all class instances (Objects) and arrays is allocated. *This is where your objects live.* Shared among all threads.
    *   **Stack Area:** Stores frames. A frame holds local variables, partial results, and nested method calls. *Each thread has its own private Stack.*
    *   **PC Register:** Contains the address of the Java virtual machine instruction currently being executed.
    *   **Native Method Stack:** Specific stack for native methods (written in C/C++) used in the app.
3.  **Execution Engine:**
    *   **Interpreter:** Reads bytecode stream line by line and executes the instructions.
    *   **JIT (Just-In-Time) Compiler:** Improves performance by compiling "hot" (frequently used) bytecode sequences into native machine code at runtime, so the interpreter doesn't have to re-read them.
    *   **Garbage Collector (GC):** A background daemon thread that automatically reclaims memory used by objects that are no longer reachable (have no references).

**⚠️ Interview Trap:**
*   **Q:** Does the JIT compiler compile *all* the code?
*   **A:** No. It only compiles "hot spots" (frequently executed methods/loops) to native code. The rest is interpreted. This balances startup time (interpreting is instant) vs peak performance (compiling takes time).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Stack Overflow Trap**
    *   **Code:** `class A { A() { new A(); } } public static void main(String[] args) { new A(); }`
    *   **The Trap:** The constructor creates a new instance of A, which calls the constructor again, which creates a new instance... Infinite recursion.
    *   **Output:** `java.lang.StackOverflowError`. Infinite recursion fills up the Stack memory frames.
*   **Problem 2: Heap Space Trap**
    *   **Code:** `ArrayList<int[]> list = new ArrayList<>(); while(true) { list.add(new int[1000000]); }`
    *   **The Trap:** You are creating massive arrays and adding them to a static-like list (reachable). The GC cannot delete them because they are still being referenced by the list.
    *   **Output:** `java.lang.OutOfMemoryError: Java heap space`.

**📝 Assignment:**
*   **Write a program** that deliberately causes a `StackOverflowError` by creating a recursive method without a base case. Run it and check the output.

### 3. JDK, JRE, JVM
**Detailed Explanation:**
These acronyms are often confused but represent different layers:
*   **JVM (Java Virtual Machine):** The *abstract* computing machine. It exists only in memory specification. It defines how bytecode should be executed.
*   **JRE (Java Runtime Environment):** The *implementation* of JVM. It physically exists on your disk. It contains the JVM binary + Standard Libraries (`rt.jar`, `java.lang`, `java.util`, etc.) + other supporting files. It is sufficient for *running* programs.
*   **JDK (Java Development Kit):** The full kit for *developers*. It physically exists. It contains the JRE + Development Tools (like `javac` compiler, `java` launcher, `javadoc`, `jdb` debugger).

**⚠️ Interview Trap:**
*   **Q:** Can I run a Java program with just the JVM?
*   **A:** No, you need the JRE. The JVM is just the engine; it needs fuel (Class Libraries) to do anything useful. You can't even print "Hello World" without the `java.lang` package which is part of the JRE libraries.

**📝 Assignment:**
*   **Write a program** (a simple "Hello World") and execute it from the command line using `java MainClass` to confirm your JRE is correctly set up.

### 4. Class Structure & Primitives
**Detailed Explanation:**
A Java program consists of classes. A source file (`.java`) can have multiple classes but only one `public` class, and the filename must match the public class name.
*   **Structure:**
    ```java
    package com.example; // 1. Package statement (optional, for grouping)
    import java.util.*;  // 2. Import statements (to use other classes)
    public class Main {  // 3. Class declaration
        int x = 10;      // 4. Field (Instance Variable)
        static int y;    // 5. Static Variable
        void display() { // 6. Method
           int local = 5; // 7. Local variable
        }
    }
    ```
*   **Primitive Data Types:** Java has 8 built-in types that are NOT objects. They store values directly.
    *   **Integer types:**
        *   `byte`: 8-bit (-128 to 127). Used for raw data/streams.
        *   `short`: 16-bit (-32,768 to 32,767). Rarely used.
        *   `int`: 32-bit (Default for numbers).
        *   `long`: 64-bit (Use 'L' suffix, e.g., `100L`).
    *   **Floating point:**
        *   `float`: 32-bit (Use 'f' suffix, e.g., `3.14f`).
        *   `double`: 64-bit (Default for decimals). precision is higher.
    *   **Character:**
        *   `char`: 16-bit unsigned Unicode character (e.g., 'A', '\u0041').
    *   **Boolean:**
        *   `boolean`: `true` or `false`. (Size is JVM dependent, usually 1 bit logically but 1 byte/int physically).

**💡 Why use Primitives? Aren't Objects better?**
*   **Why:** Performance and Memory. Primitives exist on the **Stack** (fast access) and use very little memory (int = 4 bytes). Objects (like `Integer` wrapper) exist on the **Heap**, require object headers (12-16 bytes overhead) + GC management, and involve pointer dereferencing.
*   **Alternative:** Always use Wrapper Classes (`Integer`, `Double`). *Consequence:* Huge memory/performance penalty for simple math operations.

**🧠 Predict the Output:**
```java
public class PrimitiveTest {
    public static void main(String[] args) {
        int x; 
        // System.out.println(x); // Uncommenting this line causes what?
        
        int y = 5;
        System.out.println(y++); // A
        System.out.println(++y); // B
    }
}
```
*   **Answer:**
    *   Uncommenting `x` causes a **Compile Time Error** (Variable not initialized). Local variables MUST be initialized before use.
    *   A: Prints 5 (Post-increment: print first, then increase).
    *   B: Prints 7 (Pre-increment: y was 6, increase to 7, then print).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: The Byte Overflow**
    *   **Code:** `byte b = 127; b++; System.out.println(b);`
    *   **The Trap:** Byte range is -128 to 127. Adding 1 to the maximum value (127) causes a binary wraparound to the minimum value.
    *   **Output:** `-128`.
*   **Problem 2: The Character Math**
    *   **Code:** `char c = 'A'; System.out.println(c + 1);`
    *   **The Trap:** 'A' corresponds to ASCII/Unicode value 65. When you use `+` with a number, Java promotes the `char` to an `int`.
    *   **Output:** `66` (Prints integer value, not 'B', unless cast back to char like `(char)(c+1)`).

**📝 Assignment:**
*   **Write a program** that declares variables of all 8 primitive types. Assign them values and print them. Also, try to assign a `double` value to a `float` variable without the `f` suffix and observe the compile error.

---

## Session 2 & 3: Basic Programming Concepts

### 1. Variables and Tokens
**Detailed Explanation:**
*   **Token:** The smallest individual unit in a program.
    *   **Keywords:** Reserved words with special meaning (`class`, `public`, `if`, `void`). You cannot use them as names.
    *   **Identifiers:** Names given to classes, methods, variables (e.g., `myVariable`). Must not start with a digit. Case-sensitive.
    *   **Literals:** Constant strings/numbers (`100`, `"Hello"`, `true`, `null`).
*   **Variables:** Named storage locations in memory.
    *   **Local Variable:** Declared inside a method. Destroyed when method ends. Stored in Stack. No default value.
    *   **Instance Variable:** Declared inside class but outside methods. Belongs to an object. Stored in Heap. Has default values (0, null, false).
    *   **Static Variable:** Declared with `static`. Belongs to the class. Stored in Method Area. Common to all objects.

**⚠️ Interview Trap:**
*   **Q:** Is `null` a keyword?
*   **A:** Technically, `null` is a **literal**, not a keyword (similar to `true` and `false`). However, it is a reserved word that you cannot use as an identifier.

**📝 Assignment:**
*   **Write a program** that defines a local, instance, and static variable. Print them all from the `main` method (you may need to create an object for the instance variable).

### 2. Casting (Widening vs Narrowing)
**Detailed Explanation:**
*   **Implicit Casting (Widening):** Converting a smaller data type to a larger one. This is safe, no data is lost. Java does it automatically.
    *   Order: `byte -> short -> char -> int -> long -> float -> double`.
    *   *Example:* `int i = 100; long l = i;`
*   **Explicit Casting (Narrowing):** Converting a larger data type to a smaller one. This is unsafe, data might be lost or truncated. You must force it manually.
    *   *Example:* `double d = 9.99; int i = (int) d;` (Result is 9, fraction .99 is lost).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Float Literal Trap**
    *   **Code:** `float f = 3.5;`
    *   **The Trap:** By default, decimal numbers like `3.5` are treated as `double` (64-bit) in Java. You cannot assign a double to a float (32-bit) without casting.
    *   **Output:** Compile Time Error: "incompatible types: possible lossy conversion from double to float". Correction: `3.5f`.
*   **Problem 2: Int Division leads to 0**
    *   **Code:** `double d = 1 / 2;`
    *   **The Trap:** 1 and 2 are integers. The division operator `/` performs **integer division** first. 1/2 in integers is 0. Then, that 0 is cast to a double (0.0).
    *   **Output:** `0.0`. Correction: `1.0 / 2` or `1 / 2.0`.

**📝 Assignment:**
*   **Write a program** that performs explicit casting. Access the ASCII value of character 'A' by casting it to `int`, and try casting a large `double` to `int` to see the data truncation.

### 3. Control Statements (Switch case)
**Detailed Explanation:**
*   **Decision Making:**
    *   `if`, `if-else`: Boolean conditions.
    *   `switch`: Multi-branch selection. Works on `byte`, `short`, `char`, `int`, `String` (Java 7+), and `Enum`. It does NOT work on `long`, `float`, `double`, or `boolean`.
*   **Looping:**
    *   `for`: When number of iterations is known (e.g., iterate array).
    *   `while`: When number of iterations is unknown (e.g., read file until EOF). Checks condition *before* execution.
    *   `do-while`: Checks condition *after* execution (guarantees at least one run).
*   **Jump:** `break` (exit loop/switch), `continue` (skip current iteration).

**⚠️ Interview Trap:**
*   **Q:** What happens if you forget `break` in a switch case?
*   **A:** **Fall-through.** The program executes the matching case AND continues executing all subsequent cases until it finds a break or the switch ends.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Assignment in If Condition**
    *   **Code:** `boolean b = false; if (b = true) { System.out.println("True"); } else { System.out.println("False"); }`
    *   **The Trap:** The single `=` is an assignment operator, not equality `==`. First, `b` is assigned `true`. Then, the result of that assignment (which is `true`) is used as the if-condition.
    *   **Output:** `True`.
*   **Problem 2: The Orphan Else**
    *   **Code:** `int x = 10; if(x > 5); System.out.println("A"); else System.out.println("B");`
    *   **The Trap:** The semicolon `;` immediately after `if(x > 5)` terminates the if-statement body (it becomes an empty statement). The following `System.out.println("A")` is just a normal line of code. The `else` is now disconnected from any `if`.
    *   **Output:** Compile Time Error: "else without if".

**📝 Assignment:**
*   **Write a program** that takes an integer inputs (1-7) and prints the corresponding day of the week using a `switch` statement. Add a `default` case for invalid inputs.

### 4. Arrays
**Detailed Explanation:**
*   An array is a collection of similar types of data. In Java, **Arrays are Objects**.
*   **Creation:** `int[] arr = new int[5];` (Creates an array of size 5 filled with default values 0).
*   **Memory:** The variable `arr` (reference) is in Stack, but the actual array memory block is in Heap.
*   **Fixed Size:** Once created, you cannot change the size of an array.
*   **Multidimensional:** Arrays of arrays. `int[][] matrix = new int[3][3];`.

**💡 Why are Arrays fixed size?**
*   **Why:** The JVM allocates a single contiguous block of memory for performance. Resizing would require finding a NEW larger block and copying everything over, which is expensive.
*   **Alternative:** `ArrayList`. It handles this resizing logic for you (by creating a new array internally!).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Array Printing Trap**
    *   **Code:** `int[] arr = {1, 2}; System.out.println(arr);`
    *   **The Trap:** Arrays do not override `toString()`. The default `Object.toString()` prints the class name + hashcode.
    *   **Output:** `[I@1b6d3586` (or similar hash). Use `Arrays.toString(arr)` to print contents.
*   **Problem 2: 2D Array Sizing**
    *   **Code:** `int[][] x = new int[3][]; System.out.println(x[0]); System.out.println(x[0][0]);`
    *   **The Trap:** You only defined the rows (3). The columns are undefined (null). `x[0]` is null.
    *   **Output:** `null` then `NullPointerException` (when trying to access index 0 of null).

**📝 Assignment:**
*   **Write a program** that creates a 3x3 matrix (2D array) of integers. Initialize it with numbers 1 to 9 and print the matrix in a grid format using nested loops.

---

## Session 4: OOP Concepts

### 1. Encapsulation & Abstraction
**Detailed Explanation:**
*   **Encapsulation:** Wrapping data (variables) and code (methods) together as a single unit (Class). "Data Hiding" is achieved by declaring variables as `private` and providing public getter/setter methods. This protects the data from unauthorized or invalid access.
*   **Abstraction:** Hiding implementation details and showing only functionality to the user.
    *   *Real world example:* You drive a car by using the steering wheel and pedals (Interface). You don't need to know how the combustion engine mixes fuel and air (Implementation/Hidden Detail).

**💡 Why Encapsulation?**
*   **Why:** Control and Flexibility.
    *   If `age` is public, anyone can set `student.age = -500`.
    *   If `setAge(int a)` is used, you can add validation logic: `if(a > 0) age = a;`.
*   **Alternative:** Public fields. *Consequence:* Code that uses your class becomes tightly coupled to your internal representation. You can't change how `age` is stored later without breaking everyone's code.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Private Constructor**
    *   **Code:** `class A { private A() {} } class B { public static void main(String[] args) { A obj = new A(); } }`
    *   **The Trap:** The constructor is private. It can only be called from within class A. Class B cannot see it.
    *   **Output:** Compile Error: A() has private access in A. (This pattern is used in Singletons).
*   **Problem 2: Accessing Private Variable**
    *   **Code:** `class A { private int x=10; } class B extends A { void print() { System.out.println(x); } }`
    *   **The Trap:** Private members are NOT inherited. Subclasses cannot see private members of the parent.
    *   **Output:** Compile Error: x has private access in A.

**📝 Assignment:**
*   **Write a program** that defines a class `Student` with a private field `grade`. Try to access `grade` directly from another class. Then, add public `getGrade()` and `setGrade()` methods to access it correctly.

---

## Session 5: Static & Reference Types

### 1. Static Keyword
**Detailed Explanation:**
*   **Static Variable:** A single copy variable shared by ALL instances of the class. If one object changes it, it changes for everyone. Used for counters, constants, shared configs.
*   **Static Method:** A method that belongs to the class, not an object. Can be called without creating an object (`ClassName.method()`).
    *   *Constraint:* Static methods cannot access instance variables or `this` because they are not linked to any specific object instance.
*   **Static Block:** A block of code executed **once** when the class is first loaded into memory (even before main method).

**⚠️ Interview Trap:**
*   **Q:** Can a static method access non-static (instance) variables?
*   **A:** **NO.** Static methods run *without* an object context. Instance variables *need* a specific object to exist. The static method wouldn't know *which* object's variable to use.

**🧠 Predict the Output (Tricky!):**
```java
class Test {
    static int x = 10;
    public static void main(String[] args) {
        Test t = null;
        System.out.println(t.x); 
    }
}
```
*   **Answer:** `10`.
    *   *Why?* `x` is static. The Java compiler checks the type of `t` (which is `Test`) and replaces `t.x` with `Test.x` at compile time. It **doesn't even check** if `t` is null at runtime! This is a classic trap.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Static vs Instance Block Order**
    *   **Code:** `class A { static { System.out.print("Static "); } { System.out.print("Instance "); } } psvm { new A(); new A(); }`
    *   **The Trap:** Static block runs ONLY ONCE when class loads. Instance block runs EVERY TIME an object is created.
    *   **Output:** `Static Instance Instance`.
*   **Problem 2: This keyword in Static**
    *   **Code:** `class A { int x; static void show() { System.out.println(this.x); } }`
    *   **The Trap:** `this` refers to the *current object*. Static methods have no "current object".
    *   **Output:** Compile Error: "non-static variable this cannot be referenced from a static context".

**📝 Assignment:**
*   **Write a program** with a `static` variable `count`. In the class constructor, increment `count`. Create 3 objects and print the value of `count` to prove it is shared among all objects.

---

## Session 6: Constructors & Memory

### 1. Constructors
**Detailed Explanation:**
*   A constructor is a special block of code used to initialize a newly created object.
*   **Rules:**
    1.  Must have the same name as the class.
    2.  Must **not** have a return type (not even void).
*   **Types:**
    *   **Default Constructor:** No arguments. If you don't write *any* constructor, Java compiler adds one for you invisibly.
    *   **Parameterized Constructor:** Accepts arguments to set initial values. `Student(String n) { name = n; }`.

**❓ What happens if...**
*   **You write a parameterized constructor but no default one?**
    *   The compiler **withdraws** the free default constructor. If you write `Student(String n)`, and then try `new Student()`, it will be an error. You must explicitly write the empty constructor if you want it back.

**📝 Assignment:**
*   **Write a program** defining a class `Car` with a parameterized constructor `Car(String model)`. Try to create an object using `new Car()` and fix the error by adding a default constructor.

### 2. Pass by Value
**Detailed Explanation:**
*   **CRITICAL CONCEPT:** Java is **Strictly Pass by Value**.
*   **Primitives:** A copy of the actual value is passed. Changing the copy inside the method DOES NOT affect the original variable.
*   **Objects:** A copy of the *reference* (memory address) is passed.
    *   If you access the object using this address (`ref.name = "New"`), the original object IS changed (because both point to the same house).
    *   If you reassign the reference itself (`ref = new Object()`), the original variable IS NOT changed (you just pointed your local copy to a new house).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Recursive Constructor**
    *   **Code:** `class A { A() { new A(); } } psvm { new A(); }`
    *   **The Trap:** The constructor creates a new A, which calls the constructor, which creates a new A... Infinite loop of creation.
    *   **Output:** `StackOverflowError`.
*   **Problem 2: Return type in Constructor**
    *   **Code:** `class A { void A() { System.out.println("Hello"); } } psvm { new A(); }`
    *   **The Trap:** You accidentally added `void`. Java now treats this as a regular method named "A", NOT a constructor. The implicit default constructor is called instead, which is empty.
    *   **Output:** (Nothing is printed). The method `A()` is never called.

**📝 Assignment:**
*   **Write a program** that has a method `changeValue(int x)`. Pass a variable to it, change the value inside the method, and print the variable after the method returns to prove the original value did not change (Pass by Value).

---

## Session 7: Inheritance

### 1. Inheritance Mechanics
**Detailed Explanation:**
*   Mechanism where one class acquires the properties (fields) and behaviors (methods) of another class.
*   **Syntax:** `class Child extends Parent`.
*   **Types:** Single (A->B), Multilevel (A->B->C), Hierarchical (A->B, A->C).
*   **Multiple Inheritance:** Java classes do NOT support extensive multiple inheritance (A extends B, C) to avoid complexity ("Diamond Problem").
*   **super keyword:** Used to refer to the immediate parent class object.
    *   `super.variable`: Access parent's variable.
    *   `super()`: Call parent's constructor. **Must be the first line** in child constructor.

**🧠 Predict the Output (Construction Order):**
```java
class A { A() { System.out.print("A "); } }
class B extends A { B() { System.out.print("B "); } }
class C extends B { C() { System.out.print("C "); } }

public static void main(String[] args) {
    new C();
}
```
*   **Answer:** `A B C`.
    *   *Why?* Constructor execution starts from the Top of the hierarchy (Parent) down to the Child. `C` calls `super()` (B), `B` calls `super()` (A). `A` finishes first, then `B`, then `C`.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Cyclic Inheritance**
    *   **Code:** `class A extends B {} class B extends A {}`
    *   **The Trap:** A depends on B, B depends on A. It's an infinite logic loop.
    *   **Output:** Compile Error: "Cyclic inheritance involving A".
*   **Problem 2: Private Method Overriding**
    *   **Code:** `class A { private void show() {} } class B extends A { void show() {} }`
    *   **The Trap:** Is B overriding A's method? No. A's `show` is private, so B cannot even see it to override it. B is simply defining a *new* unrelated method.
    *   **Output:** Compiles fine, but it is **not overriding**. If you put `@Override` annotation on B's method, it would fail.

**📝 Assignment:**
*   **Write a program** with a class `Animal` having a method `makeSound()`. Create a subclass `Dog` that extends `Animal` and overrides `makeSound()` to print "Bark". Call the method on a `Dog` object.

---

## Session 8: Abstraction

### 1. Abstract Class vs Interface
**Detailed Explanation:**
*   **Abstract Class:** A class declared with `abstract`. It cannot be instantiated. It can have abstract methods (no body) and concrete methods (with body). It serves as a base for subclasses.
*   **Interface:** A completely abstract class (before Java 8). It defines a contract of "what to do" but not "how to do it".
    *   All methods are `public abstract`.
    *   All variables are `public static final` (constants).
    *   A class `implements` an interface.
    *   Java supports logical multiple inheritance via Interfaces (a class can implement multiple interfaces).

**⚠️ Interview Trap:**
*   **Q:** Can an abstract class have a constructor?
*   **A:** **Yes.** It is called when the concrete subclass is instantiated (via implicit `super()`). It's used to initialize fields of the abstract class.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Variable Hiding (Shadowing)**
    *   **Code:** `class P { int x=10; } class C extends P { int x=20; } psvm { P p = new C(); System.out.println(p.x); }`
    *   **The Trap:** **Variables are NOT overridden in Java.** They are hidden. Variable access is resolved by the *Reference Type* (P), while methods are resolved by the *Object Type* (C).
    *   **Output:** `10`. (Not 20!).
*   **Problem 2: Instantiating Abstract Class**
    *   **Code:** `abstract class A {} psvm { new A(); }`
    *   **The Trap:** Abstract classes cannot be instantiated directly.
    *   **Output:** Compile Error: "A is abstract; cannot be instantiated".

**📝 Assignment:**
*   **Write a program** defining an interface `Playable` with a method `play()`. Implement this interface in classes `Guitar` and `Piano` with different implementations. Create objects of both and call `play()`.

---

## Session 9 & 10: Advanced Features

### 1. Final Keyword
**Detailed Explanation:**
The `final` keyword restricts the user:
*   **Final Variable:** Value cannot be changed once assigned. It becomes a constant. `final double PI = 3.14;`.
*   **Final Method:** Cannot be overridden by Child class. This is used to prevent altering critical logic.
*   **Final Class:** Cannot be inherited. e.g., `String` class is final to ensure security and immutability.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Final Array Modification**
    *   **Code:** `final int[] arr = {1, 2}; arr[0] = 5; arr = new int[2];`
    *   **The Trap:** `final` on a reference variable only locks the *reference*. It does NOT lock the *object's data*.
        *   `arr[0] = 5` is VALID (changing content).
        *   `arr = new...` is INVALID (changing reference).
    *   **Output:** Compile Error at `arr = new ...`. The assignment to `arr[0]` works fine.
*   **Problem 2: Final Class Inheritance**
    *   **Code:** `final class String {} class MyString extends String {}`
    *   **The Trap:** You cannot extend a final class.
    *   **Output:** Compile Error: "cannot inherit from final String".

**📝 Assignment:**
*   **Write a program** where you define a `final` variable `MAX_SPEED`. Try to reassign a value to it and observe the compiler error.

---

## Session 12: Garbage Collection (GC)

### 1. GC Mechanics
**Detailed Explanation:**
*   In C/C++, you must manually delete memory (`free`), which causes memory leaks. In Java, GC does it for you.
*   **Eligibility:** An object is eligible for GC when it is **unreachable** (no live reference points to it).
    *   `obj = null;` (Nulling reference).
    *   `obj1 = obj2;` (Reassigning reference).
    *   `method()` ends (Local variables are destroyed, objects they held become eligible).
*   **System.gc():** Suggests the JVM to run GC, but does not guarantee it. The JVM decides based on memory pressure.
*   **finalize():** A method (now deprecated) called by GC just before destroying the object. Used for cleanup.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Eligible for GC?**
    *   **Code:** `Student s1 = new Student(); Student s2 = s1; s1 = null;` Is the object eligible for GC?
    *   **The Trap:** `s1` is null, BUT `s2` still holds a reference to the object.
    *   **Output:** No, object is alive.
*   **Problem 2: Finalize Resurrection**
    *   **Code:** Inside `finalize()`, you assign `this` (the dying object) to a static variable.
    *   **The Trap:** You "resurrected" the object. It's now reachable again.
    *   **Output:** Object is not collected. (Note: finalize is deprecated, avoid this).

**📝 Assignment:**
*   **Write a program** that creates a large number of objects in a loop (e.g., `new String("test")`) without saving references. Call `System.gc()` (optional) and observe memory usage (conceptually, or using a tool if you know how).

---

## Session 13: Strings

### 1. String Immutability
**Detailed Explanation:**
*   **Immutability:** Once a String object is created, it cannot be changed. String methods (`toUpperCase`, `concat`) return a *new* String; they don't modify the old one.
*   **String Pool:** A special memory area.
    *   `String s1 = "Hello";` -> Goes to Pool.
    *   `String s2 = "Hello";` -> Reuses the object from Pool (Memory efficient).
    *   `String s3 = new String("Hello");` -> Forces a new object in Heap, even if "Hello" exists in Pool.

**🧠 Predict the Output (String Pool):**
```java
String s1 = "Hello";
String s2 = "Hello";
String s3 = new String("Hello");

System.out.print(s1 == s2); // A
System.out.print(s1 == s3); // B
System.out.print(s1.equals(s3)); // C
```
*   **Answer:**
    *   A: `true` (Both point to same String Pool object).
    *   B: `false` (`s3` is a new object on Heap).
    *   C: `true` (Values are lexically same).

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: The Null Concatenation**
    *   **Code:** `String s = null; System.out.println(s + "Java");`
    *   **The Trap:** When you concat `null` with a String, Java converts `null` to the literal string "null". It does NOT throw NullPointerException.
    *   **Output:** `"nullJava"`.
*   **Problem 2: String Reassignment**
    *   **Code:** `String s = "A"; s.concat("B"); System.out.println(s);`
    *   **The Trap:** Strings are immutable. `concat` returns a *new* string "AB", but we didn't assign it to anything. `s` still points to "A".
    *   **Output:** `"A"`. Correct code: `s = s.concat("B");`.

**📝 Assignment:**
*   **Write a program** that initializes two string variables with the same value "Java". Use `==` to check if they share the same memory address (String Pool). Then create a third string using `new String("Java")` and check `==` with the first one.

---

## Session 15: Exception Handling

### 1. Handling flow
**Detailed Explanation:**
*   **Exception:** An event that disrupts normal flow.
*   **Types:**
    *   **Checked (Compile-time):** You MUST handle these (`IOException`).
    *   **Unchecked (Runtime):** Logic errors (`NullPointerException`). You don't have to catch them (but should fix bug).
*   **Keywords:**
    *   **try:** Code that might explode.
    *   **catch:** Safety net.
    *   **finally:** Code that *always* runs (cleanup). Runs even if try/catch returns.
    *   **throw:** Throw an exception manually.
    *   **throws:** Declare that a method might throw something.

**🧠 Predict the Output:**
```java
try {
    System.out.print("A");
    throw new Exception();
} catch (Exception e) {
    System.out.print("B");
    return; 
} finally {
    System.out.print("C");
}
```
*   **Answer:** `A B C`.
    *   *Why?* `finally` block **always** executes, even if the `catch` block calls `return`. It executes *before* the return actually happens.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Catch Order**
    *   **Code:** `try { ... } catch(Exception e) {} catch(IOException e) {}`
    *   **The Trap:** Catch blocks are checked top-down. `Exception` is the parent of `IOException`, so it catches EVERYTHING. The second catch block is unreachable.
    *   **Output:** Compile Error: "exception IOException has already been caught". Always catch specific (Child) exceptions *before* generic (Parent) ones.
*   **Problem 2: Finally vs System.exit**
    *   **Code:** `try { System.exit(0); } finally { System.out.println("Finally"); }`
    *   **The Trap:** `System.exit(0)` is the nuclear option. It kills the JVM process instantly.
    *   **Output:** Nothing. (Finally block does NOT run). This is the only case where finally doesn't run.

**📝 Assignment:**
*   **Write a program** that performs division. Wrap the code in a `try-catch` block to handle `ArithmeticException` (division by zero). Add a `finally` block to print "Operation Complete".

---
*(End of Part 1)*
