/*
    Liskov Substitution Principle (LSP)
    ===================================
    
    📋 DEFINITION:
    Subtypes must be substitutable for their base types without altering the correctness of the program.
    
    🎯 CORE CONCEPT:
    If S is a subtype of T, then objects of type T may be replaced with objects of type S 
    without breaking the application.
    
    📏 KEY RULES:
    1. Preconditions cannot be strengthened in a subtype
    2. Postconditions cannot be weakened in a subtype  
    3. Invariants of the supertype must be preserved in a subtype
    4. History constraint (the "history rule")
    
    🚨 VIOLATION INDICATORS:
    - Throwing exceptions in overridden methods when base class doesn't
    - Returning different types than expected
    - Changing method behavior dramatically
    - Making methods do nothing when they should do something
    
    💡 BENEFITS:
    - Ensures reliable inheritance hierarchies
    - Prevents runtime errors
    - Makes code more maintainable and predictable
    - Supports polymorphism properly
    
    🔍 REAL-WORLD ANALOGY:
    Think of it like electrical outlets. If you have a device that works with a standard outlet,
    any compatible outlet (subtype) should work without breaking the device or changing its behavior.
*/
// --------------------------------/--------------------------------
// ❌🔴 JavaScript Example (Before): ❌🔴

class Bird {
  fly() {
    console.log("I can fly!");
  }
}

class Penguin extends Bird {
  fly() {
    throw new Error("I can't fly!"); // This violates LSP
  }
}

function makeBirdFly(bird) {
  bird.fly();
}

const aPenguin = new Penguin();
makeBirdFly(aPenguin); // This will throw an error

// --------------------------------/--------------------------------
// ✅🟢 JavaScript Example (After): ✅🟢

//To fix this, we should rethink the class hierarchy. The fly method is not a universal behavior for all birds.
// We can create an IFlyable interface or a more specialized FlyingBird class.

class Bird {
  // Common bird behaviors, like eating or walking
  eat() {
    console.log("I can eat!");
  }
  walk() {
    console.log("I can walk!");
  }
}

class FlyingBird extends Bird {
  fly() {
    console.log("I can fly!");
  }
}

class Penguin extends Bird {
  // A penguin is a Bird, but it's not a FlyingBird
  swim() {
    console.log("I can swim!");
  }
}

function makeFlyingBirdFly(bird) {
  bird.fly();
}

const aFlyingBird = new FlyingBird();
makeFlyingBirdFly(aFlyingBird); // Works as expected
// We would not pass a Penguin to this function, thus avoiding the error.

// --------------------------------/--------------------------------
// 📚 ADDITIONAL EXAMPLES TO UNDERSTAND LSP BETTER:
// --------------------------------/--------------------------------

// ❌ Example 2: Rectangle-Square Problem (Classic LSP Violation)
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  setWidth(width) {
    this.width = width;
  }

  setHeight(height) {
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }

  setWidth(width) {
    this.width = width;
    this.height = width; // Violates LSP: changes both dimensions
  }

  setHeight(height) {
    this.width = height; // Violates LSP: changes both dimensions
    this.height = height;
  }
}

// This function expects Rectangle behavior but breaks with Square
function testRectangle(rectangle) {
  rectangle.setWidth(5);
  rectangle.setHeight(4);
  console.log(`Expected area: 20, Actual area: ${rectangle.getArea()}`);
  // With Rectangle: Expected area: 20, Actual area: 20 ✅
  // With Square: Expected area: 20, Actual area: 16 ❌ (LSP violation)
}

// ✅ Better Solution: Use composition or interfaces
class Shape {
  getArea() {
    throw new Error("Must implement getArea method");
  }
}

class RectangleFixed extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class SquareFixed extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }

  getArea() {
    return this.side * this.side;
  }
}

// --------------------------------/--------------------------------
// ❌ Example 3: Database Connection Violation
class DatabaseConnection {
  connect() {
    console.log("Connected to database");
    return true;
  }

  disconnect() {
    console.log("Disconnected from database");
    return true;
  }

  query(sql) {
    console.log(`Executing: ${sql}`);
    return { data: "sample data" };
  }
}

class ReadOnlyDatabaseConnection extends DatabaseConnection {
  query(sql) {
    if (
      sql.toLowerCase().includes("insert") ||
      sql.toLowerCase().includes("update") ||
      sql.toLowerCase().includes("delete")
    ) {
      throw new Error("Read-only connection cannot execute write operations"); // LSP violation
    }
    return super.query(sql);
  }
}

// ✅ Better Solution: Separate interfaces
class DatabaseReader {
  query(sql) {
    console.log(`Reading: ${sql}`);
    return { data: "sample data" };
  }
}

class DatabaseWriter extends DatabaseReader {
  insert(data) {
    console.log(`Inserting: ${JSON.stringify(data)}`);
    return { success: true };
  }

  update(id, data) {
    console.log(`Updating ${id}: ${JSON.stringify(data)}`);
    return { success: true };
  }

  delete(id) {
    console.log(`Deleting: ${id}`);
    return { success: true };
  }
}

// --------------------------------/--------------------------------
// ✅ Example 4: Payment Processing (Good LSP Implementation)
class PaymentProcessor {
  processPayment(amount, currency = "USD") {
    if (amount <= 0) {
      throw new Error("Amount must be positive");
    }
    return {
      success: true,
      transactionId: Math.random().toString(36).substr(2, 9),
      amount,
      currency,
      timestamp: new Date().toISOString(),
    };
  }

  refund(transactionId, amount) {
    return {
      success: true,
      refundId: Math.random().toString(36).substr(2, 9),
      originalTransactionId: transactionId,
      amount,
      timestamp: new Date().toISOString(),
    };
  }
}

class CreditCardProcessor extends PaymentProcessor {
  processPayment(amount, currency = "USD") {
    // Maintains the same contract as parent
    const result = super.processPayment(amount, currency);
    result.method = "credit_card";
    result.last4Digits = "****";
    console.log(`Credit card payment processed: $${amount} ${currency}`);
    return result;
  }
}

class PayPalProcessor extends PaymentProcessor {
  processPayment(amount, currency = "USD") {
    // Maintains the same contract as parent
    const result = super.processPayment(amount, currency);
    result.method = "paypal";
    result.paypalEmail = "user@example.com";
    console.log(`PayPal payment processed: $${amount} ${currency}`);
    return result;
  }
}

// This function works with any PaymentProcessor subclass
function processOrderPayment(processor, amount) {
  try {
    const result = processor.processPayment(amount);
    console.log(`Payment successful: ${result.transactionId}`);
    return result;
  } catch (error) {
    console.error(`Payment failed: ${error.message}`);
    return null;
  }
}

// Both work perfectly - LSP is maintained
const creditCard = new CreditCardProcessor();
const paypal = new PayPalProcessor();

processOrderPayment(creditCard, 100); // Works ✅
processOrderPayment(paypal, 100); // Works ✅

// --------------------------------/--------------------------------
// 🎯 KEY TAKEAWAYS:
// --------------------------------/--------------------------------
/*
1. BEHAVIORAL SUBTYPING: Subclasses should behave like their parent class
2. CONTRACT PRESERVATION: Don't change the expected input/output contracts
3. NO SURPRISE EXCEPTIONS: Don't throw new exceptions that parent doesn't throw
4. STRENGTHEN POSTCONDITIONS: You can provide more, but not less
5. WEAKEN PRECONDITIONS: You can accept more input, but not restrict it

🔧 HOW TO IDENTIFY LSP VIOLATIONS:
- instanceof checks in client code
- try-catch blocks specifically for subclasses
- Different behavior for different subclasses
- Overridden methods that do nothing or throw exceptions

💡 DESIGN TIPS:
- Use composition over inheritance when behavior differs significantly
- Create specific interfaces for specific behaviors
- Think "IS-A" vs "HAS-A" relationships carefully
- Test substitutability: can you replace parent with child everywhere?
*/

// --------------------------------/--------------------------------
