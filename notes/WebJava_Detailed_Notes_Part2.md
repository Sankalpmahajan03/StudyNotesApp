# Detailed Web-based Java Programming Notes - Part 2 (Sessions 14-29)

This document covers the **Spring Framework** ecosystem, from Core concepts to Microservices.

---

## Session 14-17: Spring Core & MVC

### 1. Inversion of Control (IoC) & DI
**Detailed Explanation:**
*   **Coupling:** `Class A` creates `new Class B()`. A depends on B.
*   **IoC:** A generic container creates B and gives it to A. A doesn't know *who* created B.
*   **Dependency Injection (DI):** The actual process of "giving B to A".
    *   **Constructor Injection:** Best practice (Mandatory dependencies).
    *   **Setter Injection:** Optional dependencies.
    *   **Field Injection:** (`@Autowired`). easy but hard to test.

**⚠️ Interview Trap:**
*   **Q:** ApplicationContext vs BeanFactory?
*   **A:**
    *   `BeanFactory`: Basic container. Lazy initialization.
    *   `ApplicationContext`: Enterprise container. Eager initialization, Event publishing, AOP support. Always use `ApplicationContext`.

### 2. Spring Bean Scopes
*   **Singleton:** (Default) One instance per container.
*   **Prototype:** New instance every time.
*   **Request:** One per HTTP Request.
*   **Session:** One per User Session.

**⚔️ Spring Challenge Set (Trap-Based):**
*   **Problem 1: Autowiring Prototype into Singleton**
    *   **Scenario:** Singleton `ServiceA` needs Prototype `ServiceB`.
    *   **The Trap:** `ServiceA` is created once. It gets ONE instance of `ServiceB`. Even if you call A 100 times, it uses that SAME `ServiceB`. The prototype behavior is lost.
    *   **Fix:** Use `Lookup Method Injection` or `ObjectFactory<ServiceB>`.

**📝 Assignment:**
*   **Write a Spring Configuration (Java Config):** Definition two beans: `UserRepository` (Repository layer) and `UserService` (Service layer). Inject the Repository into the Service using **Constructor Injection**.

---

## Sessions 18-20: Spring Boot

### 1. Auto-Configuration
**Detailed Explanation:**
Spring Boot scans your classpath. Only found `H2`? Configures in-memory DB. Found `spring-web-starter`? Configures Tomcat and DispatcherServlet.
*   `@SpringBootApplication`: Combines `@Configuration`, `@EnableAutoConfiguration`, `@ComponentScan`.

**⚠️ Interview Trap:**
*   **Q:** How to exclude a specific Auto-Configuration?
*   **A:** `@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class})`.

**📝 Assignment:**
*   **Write a Spring Boot Application Class:** Create a class `MyApp` with `main` method. Use `SpringApplication.run`. Implement `CommandLineRunner` to `System.out.println("App Started")` on startup.

---

## Sessions 21-22: Spring Data JPA

### 1. Repository Pattern
**Detailed Explanation:**
No need to write DAO implementations. Just write Interface.
*   `interface UserRepository extends JpaRepository<User, Long> {}`
*   **Query Creation:** `findByEmail(String email)` -> Spring generates SQL automatically!

**⚔️ JPA Challenge Set (Trap-Based):**
*   **Problem 1: Transaction Rollback**
    *   **Code:** Method throws `CheckedException` (e.g., IOException).
    *   **The Trap:** Spring Transaction only rolls back on **RuntimeExceptions** (Unchecked) by default. The DB change stays committed!
    *   **Fix:** `@Transactional(rollbackFor = Exception.class)`.

**📝 Assignment:**
*   **Write a Spring Data Repository:** Create an interface `ProductRepository` extending `JpaRepository<Product, Long>`. Add a **Derived Query Method** to find products by name ignoring case. (`findByName...`).

---

## Sessions 24-25: REST APIs

### 1. REST vs SOAP
*   **SOAP:** XML only. Strict Contract (WSDL). Heavy.
*   **REST:** JSON/XML. Flexible. Uses HTTP verbs.

**⚠️ Interview Trap:**
*   **Q:** What is Idempotency?
*   **A:** Doing the operation multiple times has same effect as doing it once.
    *   `GET`, `PUT`, `DELETE` are Idempotent.
    *   `POST` is NOT Idempotent (Creates multiple records).

**📝 Assignment:**
*   **Write a REST Controller:** Create `UserController` with `@RestController`. Add a `@PostMapping("/users")` endpoint that accepts a `User` object (JSON) and returns it with a "Created" status.

---

## Sessions 28-29: Microservices

### 1. Architecture
**Detailed Explanation:**
Breaking a Monolith into small, independent services communicating via HTTP/Messaging.
*   **Benefits:** Independent Scaling, Technology Agnostic (Service A in Java, Service B in Node).
*   **Challenges:** Network Latency, Distributed Transactions, Debugging.

### 2. Components
*   **API Gateway:** Single Entry Point. Routes requests.
*   **Service Discovery (Eureka):** Phonebook for services ("Where is OrderService?").
*   **Circuit Breaker (Resilience4j):** If Service B down, stop calling it to prevent cascade failure.

**⚔️ Microservice Challenge Set (Trap-Based):**
*   **Problem 1: Distributed Transactions**
    *   **Scenario:** Service A updates DB. Calls Service B. Service B fails.
    *   **The Trap:** Service A already committed. Data inconsistency.
    *   **Fix:** Use **Saga Pattern** (Compensating transactions) or Two-Phase Commit (2PC).

**📝 Assignment:**
*   **Conceptual Design:** You have `OrderService`, `PaymentService`, and `InventoryService`. Draw (or describe textually) the flow when a user places an order. How does the **API Gateway** fit in? What happens if Payment succeeds but Inventory fails?

---
**End of Web Java Notes.**
