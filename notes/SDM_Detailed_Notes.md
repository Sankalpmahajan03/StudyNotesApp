# Detailed Software Development Methodologies (SDM) & DevOps Notes

This document covers modern development practices, including Git, Agile, DevOps Tools (Docker, Kubernetes), and Automated Testing.

---

## Session 1: Version Control (Git)

### 1. Git Workflow
**Detailed Explanation:**
*   **Repository:** The database of changes.
*   **Working Directory:** Your actual files.
*   **Staging Area:** The "Checkpoint" before committing.
*   **Commit:** Snapshot of the project.
*   **Branch:** A parallel universe for development. `main` is default.

**💡 Why Staging Area?**
*   **Why:** Allows you to pick *which* changes go into a commit. You might have edited 5 files but only want to commit 2 right now.

**⚠️ Interview Trap:**
*   **Q:** What is the difference between `git pull` and `git fetch`?
*   **A:**
    *   `git fetch`: Downloads changes from remote but **does not apply them**. Safe.
    *   `git pull`: `git fetch` + `git merge`. Applies changes immediately. Risky (may conflict).

**⚔️ Command Challenge Set (Trap-Based):**
*   **Problem 1: Detached HEAD State**
    *   **Command:** `git checkout <commit-hash>`
    *   **The Trap:** You are no longer on a branch. If you commit now, your changes will be **orphaned** (lost) when you switch back to `main`.
    *   **Fix:** Create a new branch immediately: `git checkout -b new-branch`.
*   **Problem 2: Accidental Hard Reset**
    *   **Command:** `git reset --hard HEAD~1`
    *   **The Trap:** Destroys your last commit AND your local file changes. **Unrecoverable** without Reflog.
    *   **Fix:** Use `--soft` if you just want to undo the commit but keep the code.

**📝 Assignment:**
*   **Perform these Git commands:** Initialize a repo. Create file `index.html`. Commit. Create branch `feature`. Modify file. Commit. Switch to `main`. Merge `feature`. Resolve any conflicts if you created them.

---

## Session 2-8: Agile & Scrum

### 1. Agile Manifesto
**Detailed Explanation:**
"Individuals and interactions OVER processes and tools."
*   **Scrum:** A framework for Agile.
*   **Roles:** Product Owner (defines What), Scrum Master (Process leader), Team (Developers).
*   **Artifacts:** Backlog (To-Do list), Sprint Backlog (This week's To-Do).
*   **Ceremonies:** Stand-up (Daily sync), Sprint Review (Demo), Retrospective (Process improvement).

**⚠️ Interview Trap:**
*   **Q:** Who assigns tasks in Scrum?
*   **A:** **The Team.** It is self-organizing. The Manager/PO prioritizes the *Backlog*, but the Team decides *how much* they can pull into the Sprint.

**📝 Assignment:**
*   **Write a User Story** for a "Shopping Cart" feature. Include the Description ("As a user..."), Acceptance Criteria, and estimate Story Points using Fibonacci sequence.

---

## Sessions 9-11: DevOps (Docker & Kubernetes)

### 1. Docker (Containerization)
**Detailed Explanation:**
*   **Container:** Lightweight, standalone executable package of software. Includes code, runtime, system tools, libraries.
*   **Image:** The blueprint (Read-only).
*   **Container:** The running instance (Writeable layer on top).
*   **Dockerfile:** Recipe to build an image.

**💡 VM vs Container?**
*   **VM:** Virtualizes Hardware. Heavy (Needs full OS Guest). Slow boot (Minutes).
*   **Container:** Virtualizes OS (Kernel). Light (Shares Host Kernel). Fast boot (Seconds).

**⚔️ Command Challenge Set (Trap-Based):**
*   **Problem 1: Data Persistence**
    *   **Code:** Write to a file inside container. Stop container.
    *   **The Trap:** When container dies, the **Data is LOST**. The writable layer is ephemeral.
    *   **Fix:** Use **Volumes** (`-v /host/path:/container/path`) to map host folder to container.
*   **Problem 2: Docker Build Context**
    *   **Command:** `docker build .` when current dir has 10GB of random files.
    *   **The Trap:** It sends the *entire directory* to the Docker Daemon before building. Super slow.
    *   **Fix:** Use `.dockerignore`.

**📝 Assignment:**
*   **Write a `Dockerfile`** for a simple HTML page (use `nginx:alpine` as base). Build the image (`docker build -t my-site .`) and run it mapping port 80 to 8080. Open localhost:8080 to verify.

### 2. Kubernetes (K8s - Orchestration)
**Detailed Explanation:**
*   **Pod:** Smallest unit. One or more containers working together (share IP/Volume).
*   **Deployment:** Manages Pods (Scaling, Updates).
*   **Service:** Stable Network Endpoint (Load Balancer) to access Pods.
*   **Cluster:** Master Node + Worker Nodes.

**⚠️ Interview Trap:**
*   **Q:** Can a Pod span multiple Nodes?
*   **A:** **No.** A Pod is an atomic unit. It runs entirely on ONE node.

**📝 Assignment:**
*   **Write a `pod.yaml`** file to define a Kubernetes Pod named "my-pod" running the `nginx` image. (Use `kubectl apply -f pod.yaml` if you have Minikube installed, or just validate the YAML syntax).

---

## Sessions 12-16: Testing (Selenium & Automation)

### 1. Testing Pyramid
**Detailed Explanation:**
1.  **Unit Tests:** Smallest pieces (Methods). Fastest. Largest quantity. (JUnit).
2.  **Integration Tests:** Interaction between modules. (Spring Boot Test).
3.  **End-to-End (E2E) Tests:** Simulates User usage. Slowest. Smallest quantity. (Selenium).

**📝 Assignment:**
*   **Write a JUnit Test Case** for a simple `Calculator` class (`add`, `subtract`). Use `@Test` annotation and `assertEquals` to verify results.

### 2. Selenium
**Detailed Explanation:**
*   Browser Automation tool.
*   **WebDriver:** The API to control Chrome/Firefox.
*   **Locators:** ID, Name, XPath (Result of XML Path), CSS Selector.

**⚔️ Coding Challenge Set (Trap-Based):**
*   **Problem 1: Dynamic Elements (Timing)**
    *   **Code:** `driver.findElement(By.id("login")).click();`
    *   **The Trap:** Elements might load asynchronously (AJAX). If code runs faster than browser render, it crashes (`NoSuchElementException`).
    *   **Fix:** **Implicit/Explicit Waits**. `wait.until(ExpectedConditions.visibilityOfElementLocated(...))`.
*   **Problem 2: Hardcoded Sleep**
    *   **Code:** `Thread.sleep(5000);`
    *   **The Trap:** Brittle tests. If it takes 5.1s, it fails. If it takes 1s, you waste 4s.
    *   **Fix:** Always use Dynamic Waits.

**📝 Assignment:**
*   **Write a Selenium Script** (Java) that opens a browser (Chrome/Edge), navigates to `google.com`, enters a search query "Selenium WebDriver", and clicks the search button.

---
**End of SDM Notes.**
