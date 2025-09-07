/*
    Dependency Inversion Principle (DIP)
    ====================================
    
    📋 DEFINITION:
    1. High-level modules should not depend on low-level modules. Both should depend on abstractions.
    2. Abstractions should not depend on details. Details should depend on abstractions.
    
    🎯 CORE CONCEPT:
    Depend on abstractions (interfaces), not concretions (implementations).
    This inverts the traditional dependency direction.
    
    📏 KEY BENEFITS:
    - Decouples high-level and low-level modules
    - Makes code more flexible and maintainable  
    - Enables easier testing through dependency injection
    - Supports the Open-Closed Principle
    - Reduces tight coupling between components
    - Facilitates parallel development
    
    🚨 VIOLATION INDICATORS:
    - High-level classes directly instantiating low-level classes
    - Concrete dependencies instead of abstract interfaces
    - Hard-coded dependencies that can't be swapped
    - Difficulty in unit testing due to tight coupling
    - Changes in low-level modules breaking high-level modules
    
    💡 IMPLEMENTATION STRATEGIES:
    1. Dependency Injection (Constructor, Setter, Interface)
    2. Inversion of Control (IoC) Containers
    3. Factory Pattern
    4. Service Locator Pattern
    5. Abstract Factory Pattern
    
    🔍 REAL-WORLD ANALOGY:
    Think of a wall switch and light bulb:
    - The switch (high-level) doesn't depend on a specific bulb (low-level)
    - Both depend on the electrical interface (abstraction)
    - You can replace any bulb without changing the switch
    - The switch works with LED, incandescent, or fluorescent bulbs
    
    🎪 COMMON SCENARIOS:
    - Database access layers
    - External API integrations
    - File system operations
    - Logging mechanisms
    - Notification systems
    - Payment processing
*/

// --------------------------------/--------------------------------
// ❌🔴 JavaScript Example (Before): ❌🔴

// A UserLogin class that is tightly coupled to a specific authentication method, like PasswordAuth.

class PasswordAuth {
  authenticate(username, password) {
    // Logic to authenticate
    console.log("Authenticating with username and password.");
    return true;
  }
}

// High-level module depends on a low-level module
class UserLogin {
  constructor() {
    this.auth = new PasswordAuth();
  }

  login(username, password) {
    if (this.auth.authenticate(username, password)) {
      console.log("Login successful.");
    }
  }
}
// --------------------------------/--------------------------------
// ✅🟢 JavaScript Example (After): ✅🟢

// We introduce an abstraction (an IAuthMethod interface) that both the high-level UserLogin module and the low-level authentication modules will depend on.

// Abstraction (Interface)
class IAuthMethod {
  authenticate() {
    throw new Error("Method not implemented!");
  }
}

// Low-level module depends on the abstraction
class PasswordAuth extends IAuthMethod {
  authenticate(username, password) {
    console.log("Authenticating with password.");
    return true;
  }
}

// Another low-level module
class SocialMediaAuth extends IAuthMethod {
  authenticate(token) {
    console.log("Authenticating with social media token.");
    return true;
  }
}

// High-level module depends on the abstraction
class UserLogin {
  constructor(authMethod) {
    // We "inject" the dependency
    this.auth = authMethod;
  }

  login(credentials) {
    if (this.auth.authenticate(credentials)) {
      console.log("Login successful.");
    }
  }
}

// Example usage
const passwordLogin = new UserLogin(new PasswordAuth());
passwordLogin.login({
  username: "user",
  password: "123",
});

const socialLogin = new UserLogin(new SocialMediaAuth());
socialLogin.login("some-token");

// --------------------------------/--------------------------------
// 📚 ADDITIONAL EXAMPLES TO UNDERSTAND DIP BETTER:
// --------------------------------/--------------------------------

// ❌ Example 2: E-commerce Order Processing Violation
class EmailService {
  sendOrderConfirmation(order) {
    console.log(`Sending email confirmation for order ${order.id}`);
    // Email sending logic
  }
}

class MySQLDatabase {
  saveOrder(order) {
    console.log(`Saving order ${order.id} to MySQL database`);
    // MySQL-specific database logic
    return { success: true, id: order.id };
  }
}

class PayPalPaymentGateway {
  processPayment(amount) {
    console.log(`Processing $${amount} payment via PayPal`);
    // PayPal-specific payment logic
    return { success: true, transactionId: `pp_${Date.now()}` };
  }
}

// High-level module tightly coupled to low-level modules
class OrderProcessorBad {
  constructor() {
    // Direct dependencies on concrete classes - BAD!
    this.emailService = new EmailService();
    this.database = new MySQLDatabase();
    this.paymentGateway = new PayPalPaymentGateway();
  }

  processOrder(order, paymentAmount) {
    // Process payment
    const paymentResult = this.paymentGateway.processPayment(paymentAmount);

    if (paymentResult.success) {
      // Save to database
      const saveResult = this.database.saveOrder(order);

      if (saveResult.success) {
        // Send confirmation
        this.emailService.sendOrderConfirmation(order);
        return { success: true, message: "Order processed successfully" };
      }
    }

    return { success: false, message: "Order processing failed" };
  }
}

// Problems with the above approach:
// 1. Hard to test (can't mock dependencies)
// 2. Hard to change (switching from MySQL to PostgreSQL requires code changes)
// 3. Violates OCP (closed for modification)
// 4. High coupling

// ✅ Better Solution: Dependency Inversion with Abstractions
class INotificationService {
  sendOrderConfirmation(order) {
    throw new Error("Must implement sendOrderConfirmation method");
  }
}

class IOrderRepository {
  saveOrder(order) {
    throw new Error("Must implement saveOrder method");
  }

  findOrderById(id) {
    throw new Error("Must implement findOrderById method");
  }
}

class IPaymentGateway {
  processPayment(amount, paymentDetails) {
    throw new Error("Must implement processPayment method");
  }
}

// Low-level modules depend on abstractions
class EmailNotificationService extends INotificationService {
  sendOrderConfirmation(order) {
    console.log(`Sending email confirmation for order ${order.id}`);
    return { success: true, method: "email" };
  }
}

class SMSNotificationService extends INotificationService {
  sendOrderConfirmation(order) {
    console.log(`Sending SMS confirmation for order ${order.id}`);
    return { success: true, method: "sms" };
  }
}

class MySQLOrderRepository extends IOrderRepository {
  saveOrder(order) {
    console.log(`Saving order ${order.id} to MySQL database`);
    return { success: true, id: order.id, database: "mysql" };
  }

  findOrderById(id) {
    console.log(`Finding order ${id} in MySQL database`);
    return { id, status: "completed", database: "mysql" };
  }
}

class PostgreSQLOrderRepository extends IOrderRepository {
  saveOrder(order) {
    console.log(`Saving order ${order.id} to PostgreSQL database`);
    return { success: true, id: order.id, database: "postgresql" };
  }

  findOrderById(id) {
    console.log(`Finding order ${id} in PostgreSQL database`);
    return { id, status: "completed", database: "postgresql" };
  }
}

class StripePaymentGateway extends IPaymentGateway {
  processPayment(amount, paymentDetails) {
    console.log(`Processing $${amount} payment via Stripe`);
    return {
      success: true,
      transactionId: `stripe_${Date.now()}`,
      gateway: "stripe",
    };
  }
}

class PayPalPaymentGatewayFixed extends IPaymentGateway {
  processPayment(amount, paymentDetails) {
    console.log(`Processing $${amount} payment via PayPal`);
    return {
      success: true,
      transactionId: `paypal_${Date.now()}`,
      gateway: "paypal",
    };
  }
}

// High-level module depends on abstractions
class OrderProcessor {
  constructor(notificationService, orderRepository, paymentGateway) {
    // Depend on abstractions, not concretions
    this.notificationService = notificationService;
    this.orderRepository = orderRepository;
    this.paymentGateway = paymentGateway;
  }

  processOrder(order, paymentAmount, paymentDetails) {
    try {
      // Process payment
      const paymentResult = this.paymentGateway.processPayment(
        paymentAmount,
        paymentDetails
      );

      if (paymentResult.success) {
        // Save to database
        const saveResult = this.orderRepository.saveOrder({
          ...order,
          paymentTransactionId: paymentResult.transactionId,
        });

        if (saveResult.success) {
          // Send confirmation
          this.notificationService.sendOrderConfirmation(order);
          return {
            success: true,
            message: "Order processed successfully",
            transactionId: paymentResult.transactionId,
          };
        }
      }

      return { success: false, message: "Order processing failed" };
    } catch (error) {
      console.error("Order processing error:", error.message);
      return { success: false, message: error.message };
    }
  }
}

// Usage with different implementations
const emailOrderProcessor = new OrderProcessor(
  new EmailNotificationService(),
  new MySQLOrderRepository(),
  new StripePaymentGateway()
);

const smsOrderProcessor = new OrderProcessor(
  new SMSNotificationService(),
  new PostgreSQLOrderRepository(),
  new PayPalPaymentGatewayFixed()
);

const order = { id: 12345, customerId: "cust_001", items: ["item1", "item2"] };
const result1 = emailOrderProcessor.processOrder(order, 99.99, {
  cardToken: "tok_123",
});
const result2 = smsOrderProcessor.processOrder(order, 149.99, {
  paypalEmail: "user@example.com",
});

// --------------------------------/--------------------------------
// ✅ Example 3: Logging System with Dependency Injection
class ILogger {
  log(level, message, metadata = {}) {
    throw new Error("Must implement log method");
  }
}

class ConsoleLogger extends ILogger {
  log(level, message, metadata = {}) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`, metadata);
  }
}

class FileLogger extends ILogger {
  constructor(filename) {
    super();
    this.filename = filename;
  }

  log(level, message, metadata = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${level.toUpperCase()}: ${message} ${JSON.stringify(
      metadata
    )}`;
    console.log(`Writing to ${this.filename}: ${logEntry}`);
    // File writing logic would go here
  }
}

class DatabaseLogger extends ILogger {
  log(level, message, metadata = {}) {
    console.log(`Saving log to database: ${level} - ${message}`, metadata);
    // Database insertion logic would go here
  }
}

// High-level service that depends on logging abstraction
class UserService {
  constructor(logger, userRepository) {
    this.logger = logger;
    this.userRepository = userRepository;
  }

  createUser(userData) {
    this.logger.log("info", "Creating new user", { userId: userData.id });

    try {
      const user = this.userRepository.save(userData);
      this.logger.log("info", "User created successfully", { userId: user.id });
      return user;
    } catch (error) {
      this.logger.log("error", "Failed to create user", {
        userId: userData.id,
        error: error.message,
      });
      throw error;
    }
  }

  getUserById(id) {
    this.logger.log("info", "Retrieving user", { userId: id });

    try {
      const user = this.userRepository.findById(id);
      this.logger.log("info", "User retrieved successfully", { userId: id });
      return user;
    } catch (error) {
      this.logger.log("error", "Failed to retrieve user", {
        userId: id,
        error: error.message,
      });
      throw error;
    }
  }
}

// Mock user repository for demonstration
class MockUserRepository {
  constructor() {
    this.users = new Map();
  }

  save(userData) {
    const user = { ...userData, id: Date.now(), createdAt: new Date() };
    this.users.set(user.id, user);
    return user;
  }

  findById(id) {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }
    return user;
  }
}

// Different logging configurations
const consoleUserService = new UserService(
  new ConsoleLogger(),
  new MockUserRepository()
);

const fileUserService = new UserService(
  new FileLogger("app.log"),
  new MockUserRepository()
);

const dbUserService = new UserService(
  new DatabaseLogger(),
  new MockUserRepository()
);

// Usage
const newUser = { name: "John Doe", email: "john@example.com" };
const createdUser = consoleUserService.createUser(newUser);
fileUserService.getUserById(createdUser.id);

// --------------------------------/--------------------------------
// ✅ Example 4: Configuration-based Dependency Injection
class ServiceContainer {
  constructor() {
    this.services = new Map();
    this.singletons = new Map();
  }

  register(name, factory, singleton = false) {
    this.services.set(name, { factory, singleton });
  }

  resolve(name) {
    const service = this.services.get(name);
    if (!service) {
      throw new Error(`Service ${name} not registered`);
    }

    if (service.singleton) {
      if (!this.singletons.has(name)) {
        this.singletons.set(name, service.factory(this));
      }
      return this.singletons.get(name);
    }

    return service.factory(this);
  }
}

// Service registrations
const container = new ServiceContainer();

// Register logger services
container.register("consoleLogger", () => new ConsoleLogger());
container.register("fileLogger", () => new FileLogger("app.log"));
container.register("databaseLogger", () => new DatabaseLogger());

// Register repository services
container.register("userRepository", () => new MockUserRepository(), true); // Singleton

// Register notification services
container.register("emailNotification", () => new EmailNotificationService());
container.register("smsNotification", () => new SMSNotificationService());

// Register payment gateways
container.register("stripeGateway", () => new StripePaymentGateway());
container.register("paypalGateway", () => new PayPalPaymentGatewayFixed());

// Register order repository
container.register("mysqlOrderRepo", () => new MySQLOrderRepository());
container.register("postgresOrderRepo", () => new PostgreSQLOrderRepository());

// Register high-level services with their dependencies
container.register(
  "userService",
  (container) =>
    new UserService(
      container.resolve("consoleLogger"),
      container.resolve("userRepository")
    )
);

container.register(
  "orderProcessor",
  (container) =>
    new OrderProcessor(
      container.resolve("emailNotification"),
      container.resolve("mysqlOrderRepo"),
      container.resolve("stripeGateway")
    )
);

// Usage
const userSvc = container.resolve("userService");
const orderProc = container.resolve("orderProcessor");

const testUser = userSvc.createUser({
  name: "Jane Smith",
  email: "jane@example.com",
});
const testOrder = { id: 67890, customerId: testUser.id, items: ["product1"] };
orderProc.processOrder(testOrder, 199.99, { cardToken: "tok_456" });

// --------------------------------/--------------------------------
// 🎯 KEY TAKEAWAYS:
// --------------------------------/--------------------------------
/*
1. DEPEND ON ABSTRACTIONS: Use interfaces/abstract classes instead of concrete implementations
2. INVERT DEPENDENCIES: High-level modules should not depend on low-level modules
3. DEPENDENCY INJECTION: Inject dependencies rather than creating them internally
4. LOOSE COUPLING: Reduce dependencies between modules for better flexibility
5. TESTABILITY: Easy to mock and test when dependencies are injected

🔧 DEPENDENCY INJECTION TYPES:
- Constructor Injection: Dependencies passed through constructor (preferred)
- Setter Injection: Dependencies set through setter methods
- Interface Injection: Dependencies provided through interface methods
- Service Locator: Dependencies resolved through a service registry

💡 IMPLEMENTATION PATTERNS:
- Factory Pattern: Create objects without specifying exact classes
- Abstract Factory: Create families of related objects
- Service Container/IoC Container: Manage object dependencies
- Adapter Pattern: Make incompatible interfaces work together
- Strategy Pattern: Encapsulate algorithms and make them interchangeable

🎪 BENEFITS IN PRACTICE:
- Easy unit testing with mocked dependencies
- Flexible configuration and deployment options
- Better separation of concerns
- Easier to maintain and extend
- Supports parallel development
- Reduces code duplication
- Enables runtime behavior changes

🚨 COMMON ANTI-PATTERNS TO AVOID:
- Service Locator anti-pattern (hidden dependencies)
- Circular dependencies
- God objects that know too much
- Concrete dependencies in high-level modules
- Hard-coded configuration values
- Static method dependencies
*/

// --------------------------------/--------------------------------
