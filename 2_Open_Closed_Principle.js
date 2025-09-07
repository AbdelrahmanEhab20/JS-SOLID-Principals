/*
    Open-Closed Principle (OCP)
    ===========================
    
    📋 DEFINITION:
    Software entities (classes, modules, functions, etc.) should be OPEN for EXTENSION, 
    but CLOSED for MODIFICATION.
    
    🎯 CORE CONCEPT:
    - OPEN for Extension: You can add new functionality
    - CLOSED for Modification: Without changing existing, working code
    
    📏 KEY BENEFITS:
    - Reduces risk of breaking existing functionality
    - Promotes code reusability and maintainability
    - Supports the DRY (Don't Repeat Yourself) principle
    - Enables flexible and scalable architecture
    - Facilitates easier testing and debugging
    
    🚨 VIOLATION INDICATORS:
    - Long chains of if/else or switch statements for type checking
    - Modifying existing classes when adding new features
    - Code that breaks when new requirements are added
    - Tight coupling between components
    
    💡 IMPLEMENTATION STRATEGIES:
    1. Inheritance and Polymorphism
    2. Strategy Pattern
    3. Template Method Pattern
    4. Observer Pattern
    5. Plugin Architecture
    6. Composition over Inheritance
    
    🔍 REAL-WORLD ANALOGY:
    Think of a smartphone: You can extend its functionality by installing new apps (OPEN for extension)
    without modifying the phone's core operating system (CLOSED for modification).
    The phone provides interfaces (APIs) that apps can use to add new features.
    
    🎪 COMMON SCENARIOS:
    - Adding new payment methods to an e-commerce system
    - Supporting new file formats in a document processor
    - Adding new notification channels (email, SMS, push)
    - Implementing new sorting algorithms
    - Supporting new database providers
*/

// --------------------------------/--------------------------------
// ❌🔴 JavaScript Example (Before): ❌🔴
// A Calculator class that calculates the area of a circle and a square using conditional logic.

class AreaCalculator {
  calculateArea(shape) {
    if (shape.type === "circle") {
      return Math.PI * shape.radius * shape.radius;
    } else if (shape.type === "square") {
      return shape.side * shape.side;
    }
    // What if we need to add a triangle? We have to modify this function.
  }
}
// --------------------------------/--------------------------------
// ✅🟢 JavaScript Example (After): ✅🟢
// We make the AreaCalculator closed for modification by introducing a base Shape class and specific subclasses for each shape.

class Shape {
  calculateArea() {
    throw new Error("This method must be implemented by subclasses!");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
}

class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }

  calculateArea() {
    return this.side * this.side;
  }
}

// Now we can add new shapes without changing AreaCalculator
class AreaCalculator {
  calculateArea(shapes) {
    return shapes.map((shape) => shape.calculateArea());
  }
}

const shapes = [new Circle(5), new Square(4)];
const calculator = new AreaCalculator();
const areas = calculator.calculateArea(shapes);
console.log(areas); // Output: [ 78.53981633974483, 16 ]

// --------------------------------/--------------------------------
// 📚 ADDITIONAL EXAMPLES TO UNDERSTAND OCP BETTER:
// --------------------------------/--------------------------------

// ❌ Example 2: Discount Calculator Violation
class DiscountCalculatorBad {
  calculateDiscount(customerType, amount) {
    if (customerType === "regular") {
      return amount * 0.1; // 10% discount
    } else if (customerType === "premium") {
      return amount * 0.2; // 20% discount
    } else if (customerType === "vip") {
      return amount * 0.3; // 30% discount
    }
    // What if we need to add 'enterprise' customers? We need to modify this method!
    return 0;
  }
}

// ✅ Better Solution: Strategy Pattern Implementation
class DiscountStrategy {
  calculate(amount) {
    throw new Error("Must implement calculate method");
  }
}

class RegularCustomerDiscount extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.1; // 10% discount
  }
}

class PremiumCustomerDiscount extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.2; // 20% discount
  }
}

class VipCustomerDiscount extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.3; // 30% discount
  }
}

// New discount types can be added without modifying existing code
class EnterpriseCustomerDiscount extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.4; // 40% discount
  }
}

class StudentDiscount extends DiscountStrategy {
  calculate(amount) {
    return amount * 0.15; // 15% discount
  }
}

class DiscountCalculator {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculateDiscount(amount) {
    return this.strategy.calculate(amount);
  }
}

// Usage
const regularDiscount = new DiscountCalculator(new RegularCustomerDiscount());
console.log(`Regular discount: $${regularDiscount.calculateDiscount(100)}`); // $10

const enterpriseDiscount = new DiscountCalculator(
  new EnterpriseCustomerDiscount()
);
console.log(
  `Enterprise discount: $${enterpriseDiscount.calculateDiscount(100)}`
); // $40

// --------------------------------/--------------------------------
// ❌ Example 3: Logger Violation
class LoggerBad {
  log(message, type) {
    if (type === "file") {
      console.log(`Writing to file: ${message}`);
      // File writing logic
    } else if (type === "database") {
      console.log(`Writing to database: ${message}`);
      // Database writing logic
    } else if (type === "email") {
      console.log(`Sending email: ${message}`);
      // Email sending logic
    }
    // Adding Slack, Discord, or other channels requires modifying this method
  }
}

// ✅ Better Solution: Plugin Architecture
class Logger {
  constructor() {
    this.handlers = [];
  }

  addHandler(handler) {
    this.handlers.push(handler);
  }

  removeHandler(handler) {
    const index = this.handlers.indexOf(handler);
    if (index > -1) {
      this.handlers.splice(index, 1);
    }
  }

  log(message) {
    this.handlers.forEach((handler) => handler.handle(message));
  }
}

class LogHandler {
  handle(message) {
    throw new Error("Must implement handle method");
  }
}

class FileLogHandler extends LogHandler {
  handle(message) {
    console.log(`[FILE] ${new Date().toISOString()}: ${message}`);
    // File writing logic
  }
}

class DatabaseLogHandler extends LogHandler {
  handle(message) {
    console.log(`[DB] ${new Date().toISOString()}: ${message}`);
    // Database writing logic
  }
}

class EmailLogHandler extends LogHandler {
  constructor(recipient) {
    super();
    this.recipient = recipient;
  }

  handle(message) {
    console.log(`[EMAIL to ${this.recipient}] ${message}`);
    // Email sending logic
  }
}

// New handlers can be added without modifying existing code
class SlackLogHandler extends LogHandler {
  constructor(channel) {
    super();
    this.channel = channel;
  }

  handle(message) {
    console.log(`[SLACK #${this.channel}] ${message}`);
    // Slack API logic
  }
}

class ConsoleLogHandler extends LogHandler {
  handle(message) {
    console.log(`[CONSOLE] ${new Date().toISOString()}: ${message}`);
  }
}

// Usage
const logger = new Logger();
logger.addHandler(new FileLogHandler());
logger.addHandler(new DatabaseLogHandler());
logger.addHandler(new SlackLogHandler("general"));
logger.addHandler(new ConsoleLogHandler());

logger.log("Application started successfully");
// All handlers will process this message

// --------------------------------/--------------------------------
// ✅ Example 4: Notification System (Template Method Pattern)
class NotificationSender {
  send(message, recipient) {
    this.validateMessage(message);
    this.validateRecipient(recipient);
    const formattedMessage = this.formatMessage(message);
    this.deliverMessage(formattedMessage, recipient);
    this.logNotification(recipient, message);
  }

  validateMessage(message) {
    if (!message || message.trim().length === 0) {
      throw new Error("Message cannot be empty");
    }
  }

  validateRecipient(recipient) {
    if (!recipient) {
      throw new Error("Recipient is required");
    }
  }

  formatMessage(message) {
    // Default formatting - can be overridden
    return message;
  }

  deliverMessage(message, recipient) {
    throw new Error("Must implement deliverMessage method");
  }

  logNotification(recipient, message) {
    console.log(
      `Notification sent to ${recipient}: ${message.substring(0, 50)}...`
    );
  }
}

class EmailNotification extends NotificationSender {
  validateRecipient(recipient) {
    super.validateRecipient(recipient);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recipient)) {
      throw new Error("Invalid email address");
    }
  }

  formatMessage(message) {
    return `
      <html>
        <body>
          <h2>Notification</h2>
          <p>${message}</p>
          <hr>
          <small>This is an automated message</small>
        </body>
      </html>
    `;
  }

  deliverMessage(message, recipient) {
    console.log(`Sending email to ${recipient}`);
    // Email delivery logic
  }
}

class SMSNotification extends NotificationSender {
  validateRecipient(recipient) {
    super.validateRecipient(recipient);
    const phoneRegex = /^\+?[\d\s-()]+$/;
    if (!phoneRegex.test(recipient)) {
      throw new Error("Invalid phone number");
    }
  }

  formatMessage(message) {
    // SMS has character limits
    return message.length > 160 ? message.substring(0, 157) + "..." : message;
  }

  deliverMessage(message, recipient) {
    console.log(`Sending SMS to ${recipient}: ${message}`);
    // SMS delivery logic
  }
}

class PushNotification extends NotificationSender {
  constructor(appId) {
    super();
    this.appId = appId;
  }

  validateRecipient(recipient) {
    super.validateRecipient(recipient);
    // Validate device token format
    if (recipient.length < 64) {
      throw new Error("Invalid device token");
    }
  }

  formatMessage(message) {
    return {
      title: "Notification",
      body: message,
      badge: 1,
      sound: "default",
    };
  }

  deliverMessage(message, recipient) {
    console.log(
      `Sending push notification to device ${recipient.substring(0, 10)}...`
    );
    console.log(`Payload: ${JSON.stringify(message)}`);
    // Push notification delivery logic
  }
}

// Usage
const emailSender = new EmailNotification();
const smsSender = new SMSNotification();
const pushSender = new PushNotification("myapp123");

emailSender.send("Welcome to our service!", "user@example.com");
smsSender.send("Your verification code is 123456", "+1234567890");
pushSender.send(
  "You have a new message!",
  "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"
);

// --------------------------------/--------------------------------
// ✅ Example 5: Payment Processing (Strategy + Factory Pattern)
class PaymentMethod {
  processPayment(amount, details) {
    throw new Error("Must implement processPayment method");
  }

  validatePayment(amount, details) {
    if (amount <= 0) {
      throw new Error("Amount must be positive");
    }
  }
}

class CreditCardPayment extends PaymentMethod {
  processPayment(amount, details) {
    this.validatePayment(amount, details);
    this.validateCreditCard(details);
    console.log(`Processing $${amount} credit card payment`);
    return {
      success: true,
      transactionId: `cc_${Date.now()}`,
      method: "credit_card",
    };
  }

  validateCreditCard(details) {
    if (!details.cardNumber || !details.expiryDate || !details.cvv) {
      throw new Error("Credit card details incomplete");
    }
  }
}

class PayPalPayment extends PaymentMethod {
  processPayment(amount, details) {
    this.validatePayment(amount, details);
    console.log(`Processing $${amount} PayPal payment for ${details.email}`);
    return {
      success: true,
      transactionId: `pp_${Date.now()}`,
      method: "paypal",
    };
  }
}

class CryptoPayment extends PaymentMethod {
  constructor(currency = "BTC") {
    super();
    this.currency = currency;
  }

  processPayment(amount, details) {
    this.validatePayment(amount, details);
    console.log(
      `Processing $${amount} ${this.currency} payment to ${details.walletAddress}`
    );
    return {
      success: true,
      transactionId: `crypto_${Date.now()}`,
      method: "cryptocurrency",
      currency: this.currency,
    };
  }
}

class PaymentProcessor {
  constructor() {
    this.methods = new Map();
  }

  registerMethod(name, method) {
    this.methods.set(name, method);
  }

  processPayment(methodName, amount, details) {
    const method = this.methods.get(methodName);
    if (!method) {
      throw new Error(`Payment method ${methodName} not supported`);
    }
    return method.processPayment(amount, details);
  }

  getSupportedMethods() {
    return Array.from(this.methods.keys());
  }
}

// Usage
const processor = new PaymentProcessor();
processor.registerMethod("credit_card", new CreditCardPayment());
processor.registerMethod("paypal", new PayPalPayment());
processor.registerMethod("bitcoin", new CryptoPayment("BTC"));
processor.registerMethod("ethereum", new CryptoPayment("ETH"));

console.log("Supported methods:", processor.getSupportedMethods());

const ccResult = processor.processPayment("credit_card", 100, {
  cardNumber: "1234-5678-9012-3456",
  expiryDate: "12/25",
  cvv: "123",
});
console.log("Credit card result:", ccResult);

// --------------------------------/--------------------------------
// 🎯 KEY TAKEAWAYS:
// --------------------------------/--------------------------------
/*
1. EXTEND, DON'T MODIFY: Add new functionality through extension, not modification
2. POLYMORPHISM: Use inheritance and interfaces to enable flexible designs
3. STRATEGY PATTERN: Encapsulate algorithms and make them interchangeable
4. TEMPLATE METHOD: Define skeleton in base class, let subclasses fill in details
5. PLUGIN ARCHITECTURE: Allow new functionality to be added as plugins

🔧 DESIGN PATTERNS THAT SUPPORT OCP:
- Strategy Pattern: Different algorithms for the same task
- Template Method Pattern: Common structure with customizable steps
- Observer Pattern: Loosely coupled event handling
- Factory Pattern: Object creation without specifying exact classes
- Decorator Pattern: Add behavior without modifying existing code

💡 IMPLEMENTATION TECHNIQUES:
- Abstract base classes with virtual methods
- Interface-based programming
- Dependency injection
- Configuration-driven behavior
- Plugin/module systems

🎪 BENEFITS IN PRACTICE:
- Easier to add new features
- Reduced regression risk
- Better code organization
- Improved testability
- Enhanced maintainability
- Support for team development
*/

// --------------------------------/--------------------------------
