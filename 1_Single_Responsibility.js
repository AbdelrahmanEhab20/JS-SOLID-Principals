/*
    Single Responsibility Principle (SRP)
    ====================================
    
    📋 DEFINITION:
    A class should have only ONE reason to change. Each class should be responsible for a single, 
    well-defined task or functionality.
    
    🎯 CORE CONCEPT:
    "Do one thing and do it well" - A class should have only one job or responsibility.
    
    📏 KEY INDICATORS OF VIOLATION:
    - Classes with multiple unrelated methods
    - Classes that handle multiple concerns (data + persistence + validation + formatting)
    - Methods that do too many different things
    - Classes that change for multiple reasons
    
    🚨 VIOLATION SIGNS:
    - Long class names with "And", "Or", "Manager", "Handler"
    - Classes with many import statements
    - Difficulty in naming the class concisely
    - Hard to write unit tests (too many dependencies)
    
    💡 BENEFITS:
    - Easier to understand and maintain
    - Reduced coupling between components
    - Better testability (focused, isolated tests)
    - Improved code reusability
    - Easier to extend and modify
    - Better adherence to DRY principle
    
    🔍 REAL-WORLD ANALOGY:
    Think of a class as a single-purpose tool:
    - A hammer's only job is to hammer nails
    - A screwdriver's only job is to turn screws  
    - A saw's only job is to cut materials
    
    If a hammer also had to saw wood and turn screws, it would be less effective and more complex.
    Similarly, a class that handles multiple unrelated responsibilities becomes difficult to manage, test, and debug.
    
    🎪 COMMON RESPONSIBILITIES TO SEPARATE:
    - Business Logic vs Data Access
    - Validation vs Processing
    - Formatting vs Calculation
    - Logging vs Core Functionality
    - Configuration vs Execution
*/

// --------------------------------/--------------------------------
// ❌🔴 JavaScript Example (Before): ❌🔴
// Imagine a User class that handles both user data and saving that data to a database.

class User1 {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  saveToDatabase() {
    // Logic to save user to the database
    console.log(`Saving user ${this.name} to the database.`);
  }
}
// --------------------------------/--------------------------------
// ✅🟢 JavaScript Example (After): ✅🟢
// To apply SRP, we separate the concerns. The User class now only holds user data, and a new UserRepository class handles the database logic.

class User2 {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class UserRepository {
  save(user) {
    // Logic to save the user to the database
    console.log(`Saving user ${user.name} to the database.`);
  }
}
// calling the classes AFTER APPLYING THE PRINCIPLE
const user = new User2("John Doe", "john.doe@example.com");
const userRepository = new UserRepository();
userRepository.save(user);

// --------------------------------/--------------------------------
// 📚 ADDITIONAL EXAMPLES TO UNDERSTAND SRP BETTER:
// --------------------------------/--------------------------------

// ❌ Example 2: Email Service Violation (Multiple Responsibilities)
class EmailServiceBad {
  constructor() {
    this.emails = [];
  }

  // Responsibility 1: Email composition
  composeEmail(to, subject, body) {
    return {
      to,
      subject,
      body,
      timestamp: new Date(),
      id: Math.random().toString(36).substr(2, 9),
    };
  }

  // Responsibility 2: Email validation
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Responsibility 3: Email storage
  saveEmail(email) {
    this.emails.push(email);
    console.log(`Email saved to database: ${email.id}`);
  }

  // Responsibility 4: Email sending
  sendEmail(email) {
    console.log(`Sending email to ${email.to}: ${email.subject}`);
    // SMTP logic here
  }

  // Responsibility 5: Email formatting
  formatAsHtml(email) {
    return `
      <html>
        <body>
          <h2>${email.subject}</h2>
          <p>To: ${email.to}</p>
          <p>${email.body}</p>
        </body>
      </html>
    `;
  }

  // Responsibility 6: Email logging
  logEmailActivity(action, email) {
    console.log(`[${new Date().toISOString()}] ${action}: ${email.id}`);
  }
}

// ✅ Better Solution: Separate Responsibilities
class Email {
  constructor(to, subject, body) {
    this.to = to;
    this.subject = subject;
    this.body = body;
    this.timestamp = new Date();
    this.id = Math.random().toString(36).substr(2, 9);
  }
}

class EmailValidator {
  static validate(emailAddress) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailAddress);
  }

  static validateEmail(email) {
    return this.validate(email.to);
  }
}

class EmailRepository {
  constructor() {
    this.emails = [];
  }

  save(email) {
    this.emails.push(email);
    console.log(`Email saved: ${email.id}`);
  }

  findById(id) {
    return this.emails.find((email) => email.id === id);
  }
}

class EmailSender {
  send(email) {
    console.log(`Sending email to ${email.to}: ${email.subject}`);
    // SMTP logic here
    return { success: true, messageId: `msg_${email.id}` };
  }
}

class EmailFormatter {
  static toHtml(email) {
    return `
      <html>
        <body>
          <h2>${email.subject}</h2>
          <p>To: ${email.to}</p>
          <p>${email.body}</p>
        </body>
      </html>
    `;
  }

  static toPlainText(email) {
    return `Subject: ${email.subject}\nTo: ${email.to}\n\n${email.body}`;
  }
}

class EmailLogger {
  static log(action, email) {
    console.log(`[${new Date().toISOString()}] ${action}: ${email.id}`);
  }
}

// Usage with separated responsibilities
const email = new Email("user@example.com", "Welcome!", "Hello and welcome!");

if (EmailValidator.validateEmail(email)) {
  const repository = new EmailRepository();
  const sender = new EmailSender();

  repository.save(email);
  EmailLogger.log("SAVED", email);

  const result = sender.send(email);
  EmailLogger.log("SENT", email);

  const htmlFormat = EmailFormatter.toHtml(email);
  console.log("Formatted email:", htmlFormat);
}

// --------------------------------/--------------------------------
// ❌ Example 3: Report Generator Violation
class ReportGeneratorBad {
  constructor(data) {
    this.data = data;
  }

  // Responsibility 1: Data processing
  processData() {
    return this.data.map((item) => ({
      ...item,
      processed: true,
      processedAt: new Date(),
    }));
  }

  // Responsibility 2: Data validation
  validateData() {
    return this.data.every((item) => item.id && item.name);
  }

  // Responsibility 3: Report formatting
  formatAsHTML() {
    const processed = this.processData();
    return `<html><body><h1>Report</h1><ul>${processed
      .map((item) => `<li>${item.name}</li>`)
      .join("")}</ul></body></html>`;
  }

  // Responsibility 4: File operations
  saveToFile(filename, content) {
    console.log(`Saving report to ${filename}`);
    // File system operations
  }

  // Responsibility 5: Email sending
  emailReport(recipient, content) {
    console.log(`Emailing report to ${recipient}`);
    // Email sending logic
  }

  // Responsibility 6: Database logging
  logReportGeneration() {
    console.log(`Report generated at ${new Date()}`);
    // Database logging
  }
}

// ✅ Better Solution: Single Responsibility Classes
class ReportData {
  constructor(data) {
    this.data = data;
    this.processedAt = null;
  }

  getRawData() {
    return this.data;
  }

  isProcessed() {
    return this.processedAt !== null;
  }
}

class DataValidator {
  static validate(data) {
    return data.every((item) => item.id && item.name);
  }
}

class DataProcessor {
  static process(data) {
    return data.map((item) => ({
      ...item,
      processed: true,
      processedAt: new Date(),
    }));
  }
}

class ReportFormatter {
  static toHTML(data) {
    return `<html><body><h1>Report</h1><ul>${data
      .map((item) => `<li>${item.name}</li>`)
      .join("")}</ul></body></html>`;
  }

  static toJSON(data) {
    return JSON.stringify(data, null, 2);
  }

  static toCSV(data) {
    const headers = Object.keys(data[0]).join(",");
    const rows = data.map((item) => Object.values(item).join(","));
    return [headers, ...rows].join("\n");
  }
}

class FileManager {
  static save(filename, content) {
    console.log(`Saving to ${filename}`);
    // File system operations
    return { success: true, path: filename };
  }
}

class ReportEmailer {
  static send(recipient, content, subject = "Report") {
    console.log(`Emailing report to ${recipient}`);
    // Email sending logic
    return { success: true, messageId: `msg_${Date.now()}` };
  }
}

class ReportLogger {
  static logGeneration(reportType, recordCount) {
    console.log(
      `${reportType} report generated at ${new Date()} with ${recordCount} records`
    );
    // Database logging
  }
}

// Usage with proper separation
const rawData = [
  { id: 1, name: "John Doe", department: "Engineering" },
  { id: 2, name: "Jane Smith", department: "Marketing" },
];

const reportData = new ReportData(rawData);

if (DataValidator.validate(reportData.getRawData())) {
  const processedData = DataProcessor.process(reportData.getRawData());
  const htmlReport = ReportFormatter.toHTML(processedData);

  FileManager.save("report.html", htmlReport);
  ReportEmailer.send("manager@company.com", htmlReport, "Monthly Report");
  ReportLogger.logGeneration("Monthly", processedData.length);
}

// --------------------------------/--------------------------------
// 🎯 KEY TAKEAWAYS:
// --------------------------------/--------------------------------
/*
1. ONE REASON TO CHANGE: Each class should have only one reason to be modified
2. COHESION: All methods in a class should work together toward a single purpose
3. SEPARATION OF CONCERNS: Different concerns should be handled by different classes
4. TESTABILITY: Single-responsibility classes are easier to test in isolation
5. REUSABILITY: Focused classes can be reused in different contexts

🔧 HOW TO IDENTIFY SRP VIOLATIONS:
- Ask "What does this class do?" - if you use "and" in the answer, it likely violates SRP
- Count the reasons a class might change - should be only one
- Look for classes with many imports or dependencies
- Check if the class has methods that don't relate to each other

💡 REFACTORING STRATEGIES:
- Extract Method: Move unrelated methods to new classes
- Extract Class: Create new classes for different responsibilities
- Move Method: Transfer methods to more appropriate classes
- Use Composition: Combine single-responsibility classes to achieve complex behavior

🎪 COMMON PATTERNS FOR SRP:
- Repository Pattern: Separate data access logic
- Service Layer: Separate business logic
- Factory Pattern: Separate object creation logic
- Observer Pattern: Separate notification logic
- Strategy Pattern: Separate algorithm implementations
*/

// --------------------------------/--------------------------------
