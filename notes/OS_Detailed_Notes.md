# Detailed Operating Systems & Linux Notes

This document covers the Operating Systems portion of your syllabus, focusing on Linux commands, Shell Scripting, Process Management, and Memory Management.

---

## Session 1 & 2: Introduction to OS & Linux

### 1. OS Basics & Kernel Modes
**Detailed Explanation:**
*   **Kernel:** The core of the OS. Manages hardware (CPU, RAM, Disks).
*   **User Mode:** Where applications run. Restricted access.
*   **Kernel Mode:** Where OS runs. Unrestricted access.
*   **System Call:** The bridge. When an app needs to save a file, it calls a System Call (`write`), triggering a switch from User to Kernel mode.

**⚠️ Interview Trap:**
*   **Q:** Is `printf` a system call?
*   **A:** **No.** It's a C library function. It *calls* the system call `write()` internally.

**📝 Assignment:**
*   **Write a C program** that uses `printf` (standard library) and `write` (system call, fileno 1) to print to the console. Compile and run it on Linux (or WSL).

### 2. Linux File Permissions
**Detailed Explanation:**
*   `rwx` (Read=4, Write=2, Execute=1).
*   Groups: User (u), Group (g), Others (o).
*   `chmod 755 file`: User(4+2+1=7), Group(4+0+1=5), Others(4+0+1=5).

**⚔️ Shell Challenge Set (Trap-Based):**
*   **Problem 1: Directory Execute Permission**
    *   **Scenario:** You have Read permission on a directory but NO Execute permission.
    *   **The Trap:** You can list files (`ls`) but you **cannot cd into it** or access file metadata. Execute (`x`) on a directory means "Permission to enter".
    *   **Output:** `Permission denied` when trying to `cd`.

**📝 Assignment:**
*   **Write a Shell Script** that creates a directory `test_dir` and a file inside it. Change the permissions of the directory to `600` (Read/Write, No Execute). Try to `cd` into it and observe the error. Then fix it by changing to `700`.

---

## Sessions 3: Shell Programming (Bash)

### 1. Variables & Logic
**Detailed Explanation:**
*   **Shebang:** `#!/bin/bash`
*   **Variables:** `NAME="John"` (No spaces around `=`). Access with `$NAME`.
*   **Test:** `if [ "$a" -eq "$b" ]; then ... fi`

**⚠️ Interview Trap:**
*   **Q:** What is the difference between `$@` and `$*`?
*   **A:** Both mean "All arguments".
    *   `"$@"` treats each arg as a separate string ("Arg1", "Arg2").
    *   `"$*"` treats all as ONE single string ("Arg1 Arg2").

**⚔️ Scripting Challenge Set (Trap-Based):**
*   **Problem 1: Spaces in Filenames**
    *   **Code:** `for f in *.txt; do rm $f; done`
    *   **The Trap:** If a file is named "My File.txt", bash expands `$f` to `My` and `File.txt`. `rm` tries to delete `My` and `File.txt` separately.
    *   **Fix:** Always quote variables: `rm "$f"`.
*   **Problem 2: If Statement Syntax**
    *   **Code:** `if [$a == $b]` (Missing spaces).
    *   **The Trap:** `[` is actually a command called `test`. It needs spaces around it to work.
    *   **Output:** `command not found`. Correct: `if [ "$a" == "$b" ]`.

**📝 Assignment:**
*   **Write a Bash Script** that accepts a filename as a command-line argument. Check if the file exists. If yes, print "File Found"; using `cat` command, print its content. If no, create it.

---

## Sessions 4 & 5: Processes

### 1. Process Lifecycle & Scheduling
**Detailed Explanation:**
*   **States:** New, Ready, Running, Waiting, Terminated.
*   **Fork System Call:** Creates a child process. Returns `0` to child, `PID` to parent.
*   **Zombie:** A child process that has finished execution but the parent hasn't `wait()`ed for it. It still occupies an entry in the Process Table.
*   **Orphan:** A child process whose parent died. `init` (PID 1) adopts it.

**💡 Why Context Switch is expensive?**
*   **Why:** The CPU must save the entire state (Registers, Program Counter) of the old process and load the new one. This flushes the Cache (L1/L2), causing performance hits.

**⚔️ C Code Challenge Set (Trap-Based):**
*   **Problem 1: Fork Bomb**
    *   **Code:** `while(1) fork();`
    *   **The Trap:** Exponential process creation.
    *   **Output:** System Hang / Crash (Resource Starvation).
*   **Problem 2: Zombie Creation**
    *   **Code:** Parent sleeps for 100s, Child exits immediately.
    *   **The Trap:** Check `ps -ef`. Child shows as `<defunct>` (Zombie). The OS cannot free its PID until Parent reads the exit code.

**📝 Assignment:**
*   **Write a C program** using `fork()`. Takes the Parent process print its PID and "I am Parent". Child process prints its PID and "I am Child". Use `wait()` in the parent to prevent Valid Zombie creation.

---

## Sessions 6 & 7: Memory Management

### 1. Paging & Segmentation
**Detailed Explanation:**
*   **Fragmentation:**
    *   **External:** Free blocks are scattered (Paging solves this).
    *   **Internal:** Process doesn't use full page (Last page is half empty).
*   **Paging:** Divide RAM into fixed chunks (Frames) and Process into chunks (Pages). Map via Page Table.
*   **TLB (Translation Lookaside Buffer):** A hardware cache for Page Table. speeds up "Virtual Address -> Physical Address" translation.

**⚠️ Interview Trap:**
*   **Q:** Does a 32-bit OS usually access 4GB RAM?
*   **A:** **Yes.** 2^32 = 4,294,967,296 bytes = 4GB.

**📝 Assignment:**
*   **Write a C simulator** for paging. Given a Page Size of 4KB and a Page Table (array mapping Page->Frame), write a function `translate(virtual_addr)` that calculates the physical address.

---

## Sessions 8 & 9: Virtual Memory & Deadlocks

### 1. Virtual Memory
**Detailed Explanation:**
*   **Illusion:** Programs assume they have infinite continuous memory. OS maps it to RAM + Disk (Swap).
*   **Thrashing:** When the OS spends more time swapping pages in/out than executing instructions. Caused by lack of RAM.

**📝 Assignment:**
*   **Write a C program** that allocates a large chunk of memory (e.g., 500MB) using `malloc`, fills it with data, and waits for user input. Run it and monitor the system's memory usage (using Task Manager or `top`).

### 2. Deadlock Conditions (Coffman Conditions)
**Detailed Explanation:**
Deadlock happens if ALL 4 are true:
1.  **Mutual Exclusion:** Resource held by 1 process.
2.  **Hold and Wait:** Process holding resource waits for another.
3.  **No Preemption:** Process cannot be forced to give up resource.
4.  **Circular Wait:** A->B->C->A.

**⚔️ Challenge Set (Trap-Based):**
*   **Problem 1: The Dining Philosophers**
    *   **Scenario:** 5 Philosophers, 5 Forks. Everyone picks up Left fork.
    *   **The Trap:** Everyone waits for Right fork. Deadlock.
    *   **Fix:** Resource Ordering (Always pick lower numbered fork first).

**📝 Assignment:**
*   **Write a Java/C program** to simulate a Deadlock. Create two threads `T1` and `T2`, and two locks `L1` and `L2`. Have T1 lock L1 then wait for L2, while T2 locks L2 then waits for L1.

---
**End of OS Notes.**
