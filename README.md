## 🌀 Saga Pattern Simulator

*A tiny project about big distributed system problems.*

---

### 🌍 Why this project exists

Imagine this:
You're running a microservices system payments, inventory, shipping, all talking to each other like coworkers in a rush-hour Slack channel.

Everything works perfectly… **until it doesn’t.**
One service fails, and suddenly the whole workflow is corrupted.
Money is charged.
Stock is reserved.
Shipping dies.
And your customer is now angry in 4K resolution.

Traditional database **transactions can’t span microservices**.
So how do real systems recover gracefully?

👉 **Enter the Saga Pattern.**
A “try this, and if it breaks, undo everything in the right order” workflow.

This project is a **minimal simulator** of that idea no frameworks, no cloud, just pure logic showing how distributed transactions are actually handled in the real world.

---

### 🔥 What this project demonstrates

* **Distributed transaction flows** across independent services
* Clean separation of

  * **actions** (do work)
  * **compensations** (undo work)
* How failures propagate across a Saga
* How compensating transactions reverse the workflow
* Why real microservices **never rely on database rollbacks**

It’s the kind of engineering concept people talk about in system design interviews or when designing “big architecture stuff.”

But here it fits in your terminal.

---

### 🧠 How it works (In one minute)

The simulator runs a sequence:

1. **PaymentService** charges the customer
2. **InventoryService** reserves an item
3. **ShippingService** tries to ship (but fails on purpose)

💥 Failure triggers the Saga engine to run rollbacks:

* Undo shipping
* Undo inventory
* Undo payment

All logged in a clean, traceable workflow.

---

### ▶️ Run it

```
npm install
npm start
```

Watch your terminal replay a microservice disaster… and the system gracefully cleaning up after itself.

---

### 🤓 Why this project matters (even though it’s tiny)

It demonstrates:

* Fault tolerance
* Workflow orchestration
* Microservice behavior
* Real-world rollback strategies

Concepts that sound complex → simplified into 80 lines of TypeScript.

A small repo with “big brain energy.”

---

### 💬 Want to tweak?

Try:

* Making ShippingService succeed
* Adding new steps (EmailService, LoggingService, FraudCheckService)
* Adding random failures
* Testing different compensation orders

Make it chaotic.
Make it fun.
Make it educational.

---

### ⭐ Final Words

This isn’t meant to be production-ready.
It’s meant to help you *feel* what distributed systems do behind the scenes.

Tiny code.
Huge concept.
Saga Pattern demystified.