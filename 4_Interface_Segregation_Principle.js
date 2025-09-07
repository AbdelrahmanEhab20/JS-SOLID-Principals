/*
    Interface Segregation Principle (ISP)
    =====================================
    
    📋 DEFINITION:
    Clients should not be forced to depend on interfaces they do not use.
    Prefer many small, specific interfaces over one large, bloated interface.
    
    🎯 CORE CONCEPT:
    "No client should be forced to depend on methods it does not use."
    Split large interfaces into smaller, more specific ones.
    
    📏 KEY BENEFITS:
    - Reduces coupling between components
    - Prevents classes from implementing unnecessary methods
    - Makes code more maintainable and flexible
    - Supports the Single Responsibility Principle
    - Enables better testing and mocking
    - Reduces the impact of changes
    
    🚨 VIOLATION INDICATORS:
    - Large interfaces with many unrelated methods
    - Classes implementing methods they don't need (empty implementations)
    - Classes throwing "not implemented" exceptions
    - Fat interfaces that serve multiple purposes
    - Clients depending on methods they never call
    
    💡 IMPLEMENTATION STRATEGIES:
    - Role-based interfaces (separate concerns)
    - Composition over large inheritance hierarchies
    - Interface segregation by client needs
    - Use of multiple small interfaces
    - Adapter pattern for legacy interfaces
    
    🔍 REAL-WORLD ANALOGY:
    Think of a multi-function printer vs specialized devices:
    - A multi-function printer (print, scan, fax) forces you to depend on all functions
    - Separate devices (printer, scanner, fax) let you use only what you need
    - If you only need printing, you shouldn't be forced to have scanning capabilities
    
    🎪 COMMON SCENARIOS:
    - User interfaces with different user roles
    - Database operations (read vs write vs admin)
    - Device drivers with different capabilities
    - API clients with different permission levels
    - Worker interfaces with different job types
*/

// --------------------------------/--------------------------------
// ❌🔴 JavaScript Example (Before): ❌🔴
// Imagine an Employee class that has to implement a Workable interface, but not all employees have the same responsibilities.

// A "fat" interface
class IWorkable {
  work() {
    throw new Error("Method not implemented!");
  }
  eat() {
    throw new Error("Method not implemented!");
  }
  sleep() {
    throw new Error("Method not implemented!");
  }
}

// A `Programmer` can do all of these, but what about other roles?
class Programmer extends IWorkable {
  work() {
    console.log("Programmer is coding.");
  }
  eat() {
    console.log("Programmer is eating.");
  }
  sleep() {
    console.log("Programmer is sleeping.");
  }
}
// --------------------------------/--------------------------------
// ✅🟢 JavaScript Example (After): ✅🟢
// We break down the IWorkable interface into smaller, more specific ones. Now, classes can implement only the interfaces they need.

// Smaller, specific "interfaces"
class IWorkable {
  work() {}
}

class IEatable {
  eat() {}
}

class ISleepable {
  sleep() {}
}

// Now, a Programmer can implement all three interfaces
class Programmer {
  work() {
    console.log("Programmer is coding.");
  }
  eat() {
    console.log("Programmer is eating.");
  }
  sleep() {
    console.log("Programmer is sleeping.");
  }
}

// A Robot only needs to work, not eat or sleep
class Robot {
  work() {
    console.log("Robot is performing tasks.");
  }
}

// A Manager might work and eat, but has different work patterns
class Manager {
  work() {
    console.log("Manager is in meetings.");
  }
  eat() {
    console.log("Manager is having a business lunch.");
  }
}

// --------------------------------/--------------------------------
// 📚 ADDITIONAL EXAMPLES TO UNDERSTAND ISP BETTER:
// --------------------------------/--------------------------------

// ❌ Example 2: Document Processor Violation (Fat Interface)
class IDocumentProcessor {
  openDocument() {
    throw new Error("Not implemented");
  }
  saveDocument() {
    throw new Error("Not implemented");
  }
  printDocument() {
    throw new Error("Not implemented");
  }
  scanDocument() {
    throw new Error("Not implemented");
  }
  faxDocument() {
    throw new Error("Not implemented");
  }
  emailDocument() {
    throw new Error("Not implemented");
  }
  encryptDocument() {
    throw new Error("Not implemented");
  }
  compressDocument() {
    throw new Error("Not implemented");
  }
  translateDocument() {
    throw new Error("Not implemented");
  }
}

// This class is forced to implement methods it doesn't need
class SimpleTextEditor extends IDocumentProcessor {
  openDocument() {
    console.log("Opening text document");
  }

  saveDocument() {
    console.log("Saving text document");
  }

  // Forced to implement methods it doesn't use
  printDocument() {
    throw new Error("Printing not supported in simple editor");
  }

  scanDocument() {
    throw new Error("Scanning not supported in simple editor");
  }

  faxDocument() {
    throw new Error("Faxing not supported in simple editor");
  }

  emailDocument() {
    throw new Error("Emailing not supported in simple editor");
  }

  encryptDocument() {
    throw new Error("Encryption not supported in simple editor");
  }

  compressDocument() {
    throw new Error("Compression not supported in simple editor");
  }

  translateDocument() {
    throw new Error("Translation not supported in simple editor");
  }
}

// ✅ Better Solution: Segregated Interfaces
class IDocumentReader {
  openDocument() {
    throw new Error("Not implemented");
  }
}

class IDocumentWriter {
  saveDocument() {
    throw new Error("Not implemented");
  }
}

class IPrintable {
  printDocument() {
    throw new Error("Not implemented");
  }
}

class IScannable {
  scanDocument() {
    throw new Error("Not implemented");
  }
}

class IFaxable {
  faxDocument() {
    throw new Error("Not implemented");
  }
}

class IEmailable {
  emailDocument() {
    throw new Error("Not implemented");
  }
}

class IEncryptable {
  encryptDocument() {
    throw new Error("Not implemented");
  }
}

class ICompressible {
  compressDocument() {
    throw new Error("Not implemented");
  }
}

class ITranslatable {
  translateDocument() {
    throw new Error("Not implemented");
  }
}

// Now classes only implement what they need
class SimpleTextEditorFixed extends IDocumentReader {
  openDocument() {
    console.log("Opening text document");
  }
}

class TextEditorWithSave {
  constructor() {
    this.reader = new SimpleTextEditorFixed();
    this.writer = new DocumentWriter();
  }
}

class DocumentWriter extends IDocumentWriter {
  saveDocument() {
    console.log("Saving document");
  }
}

class PrintableDocument extends IDocumentReader {
  constructor() {
    super();
    this.reader = new SimpleTextEditorFixed();
    this.printer = new DocumentPrinter();
  }

  openDocument() {
    return this.reader.openDocument();
  }
}

class DocumentPrinter extends IPrintable {
  printDocument() {
    console.log("Printing document");
  }
}

// --------------------------------/--------------------------------
// ❌ Example 3: Media Player Violation
class IMediaPlayer {
  playAudio() {
    throw new Error("Not implemented");
  }
  pauseAudio() {
    throw new Error("Not implemented");
  }
  stopAudio() {
    throw new Error("Not implemented");
  }
  playVideo() {
    throw new Error("Not implemented");
  }
  pauseVideo() {
    throw new Error("Not implemented");
  }
  stopVideo() {
    throw new Error("Not implemented");
  }
  recordAudio() {
    throw new Error("Not implemented");
  }
  recordVideo() {
    throw new Error("Not implemented");
  }
  streamLive() {
    throw new Error("Not implemented");
  }
  downloadContent() {
    throw new Error("Not implemented");
  }
}

class AudioOnlyPlayer extends IMediaPlayer {
  playAudio() {
    console.log("Playing audio");
  }
  pauseAudio() {
    console.log("Pausing audio");
  }
  stopAudio() {
    console.log("Stopping audio");
  }

  // Forced to implement video methods it doesn't support
  playVideo() {
    throw new Error("Video not supported");
  }
  pauseVideo() {
    throw new Error("Video not supported");
  }
  stopVideo() {
    throw new Error("Video not supported");
  }
  recordAudio() {
    throw new Error("Recording not supported");
  }
  recordVideo() {
    throw new Error("Recording not supported");
  }
  streamLive() {
    throw new Error("Streaming not supported");
  }
  downloadContent() {
    throw new Error("Download not supported");
  }
}

// ✅ Better Solution: Segregated Media Interfaces
class IAudioPlayer {
  playAudio() {
    throw new Error("Not implemented");
  }
  pauseAudio() {
    throw new Error("Not implemented");
  }
  stopAudio() {
    throw new Error("Not implemented");
  }
}

class IVideoPlayer {
  playVideo() {
    throw new Error("Not implemented");
  }
  pauseVideo() {
    throw new Error("Not implemented");
  }
  stopVideo() {
    throw new Error("Not implemented");
  }
}

class IAudioRecorder {
  recordAudio() {
    throw new Error("Not implemented");
  }
  stopRecording() {
    throw new Error("Not implemented");
  }
}

class IVideoRecorder {
  recordVideo() {
    throw new Error("Not implemented");
  }
  stopRecording() {
    throw new Error("Not implemented");
  }
}

class IStreamer {
  startStream() {
    throw new Error("Not implemented");
  }
  stopStream() {
    throw new Error("Not implemented");
  }
}

class IDownloader {
  downloadContent(url) {
    throw new Error("Not implemented");
  }
  getDownloadProgress() {
    throw new Error("Not implemented");
  }
}

// Now implementations are clean and focused
class AudioPlayerFixed extends IAudioPlayer {
  playAudio() {
    console.log("Playing audio");
  }
  pauseAudio() {
    console.log("Pausing audio");
  }
  stopAudio() {
    console.log("Stopping audio");
  }
}

class VideoPlayerFixed extends IVideoPlayer {
  playVideo() {
    console.log("Playing video");
  }
  pauseVideo() {
    console.log("Pausing video");
  }
  stopVideo() {
    console.log("Stopping video");
  }
}

class FullMediaPlayer {
  constructor() {
    this.audioPlayer = new AudioPlayerFixed();
    this.videoPlayer = new VideoPlayerFixed();
  }

  // Delegate to appropriate components
  playAudio() {
    return this.audioPlayer.playAudio();
  }
  playVideo() {
    return this.videoPlayer.playVideo();
  }
  // ... other delegated methods
}

// --------------------------------/--------------------------------
// ✅ Example 4: Database Operations (Role-based Segregation)
class IDatabaseReader {
  select(query) {
    throw new Error("Not implemented");
  }
  count(table) {
    throw new Error("Not implemented");
  }
  exists(table, condition) {
    throw new Error("Not implemented");
  }
}

class IDatabaseWriter {
  insert(table, data) {
    throw new Error("Not implemented");
  }
  update(table, data, condition) {
    throw new Error("Not implemented");
  }
  delete(table, condition) {
    throw new Error("Not implemented");
  }
}

class IDatabaseAdmin {
  createTable(schema) {
    throw new Error("Not implemented");
  }
  dropTable(table) {
    throw new Error("Not implemented");
  }
  backup() {
    throw new Error("Not implemented");
  }
  restore(backup) {
    throw new Error("Not implemented");
  }
}

class ITransactionManager {
  beginTransaction() {
    throw new Error("Not implemented");
  }
  commit() {
    throw new Error("Not implemented");
  }
  rollback() {
    throw new Error("Not implemented");
  }
}

// Different user roles implement different interfaces
class ReadOnlyUser extends IDatabaseReader {
  select(query) {
    console.log(`Executing SELECT: ${query}`);
    return { data: "sample data" };
  }

  count(table) {
    console.log(`Counting records in ${table}`);
    return 42;
  }

  exists(table, condition) {
    console.log(`Checking existence in ${table} where ${condition}`);
    return true;
  }
}

class DataEntryUser extends IDatabaseReader {
  constructor() {
    super();
    this.reader = new ReadOnlyUser();
    this.writer = new DataWriter();
  }

  // Read operations
  select(query) {
    return this.reader.select(query);
  }
  count(table) {
    return this.reader.count(table);
  }
  exists(table, condition) {
    return this.reader.exists(table, condition);
  }

  // Write operations
  insert(table, data) {
    return this.writer.insert(table, data);
  }
  update(table, data, condition) {
    return this.writer.update(table, data, condition);
  }
}

class DataWriter extends IDatabaseWriter {
  insert(table, data) {
    console.log(`Inserting into ${table}:`, data);
    return { success: true, id: Date.now() };
  }

  update(table, data, condition) {
    console.log(`Updating ${table} set`, data, `where ${condition}`);
    return { success: true, affected: 1 };
  }

  delete(table, condition) {
    console.log(`Deleting from ${table} where ${condition}`);
    return { success: true, affected: 1 };
  }
}

class DatabaseAdmin {
  constructor() {
    this.reader = new ReadOnlyUser();
    this.writer = new DataWriter();
    this.admin = new AdminOperations();
    this.transactionManager = new TransactionManager();
  }

  // Has access to all operations through composition
}

class AdminOperations extends IDatabaseAdmin {
  createTable(schema) {
    console.log("Creating table with schema:", schema);
    return { success: true };
  }

  dropTable(table) {
    console.log(`Dropping table: ${table}`);
    return { success: true };
  }

  backup() {
    console.log("Creating database backup");
    return { success: true, file: "backup_" + Date.now() };
  }

  restore(backup) {
    console.log(`Restoring from backup: ${backup}`);
    return { success: true };
  }
}

class TransactionManager extends ITransactionManager {
  constructor() {
    super();
    this.inTransaction = false;
  }

  beginTransaction() {
    console.log("Beginning transaction");
    this.inTransaction = true;
    return { transactionId: Date.now() };
  }

  commit() {
    console.log("Committing transaction");
    this.inTransaction = false;
    return { success: true };
  }

  rollback() {
    console.log("Rolling back transaction");
    this.inTransaction = false;
    return { success: true };
  }
}

// Usage examples
const readOnlyUser = new ReadOnlyUser();
readOnlyUser.select("SELECT * FROM users");
// readOnlyUser.insert(); // This method doesn't exist - good!

const dataEntryUser = new DataEntryUser();
dataEntryUser.select("SELECT * FROM products");
dataEntryUser.insert("products", { name: "New Product", price: 99.99 });
// dataEntryUser.dropTable(); // This method doesn't exist - good!

// --------------------------------/--------------------------------
// 🎯 KEY TAKEAWAYS:
// --------------------------------/--------------------------------
/*
1. INTERFACE SEGREGATION: Break large interfaces into smaller, focused ones
2. CLIENT-DRIVEN DESIGN: Design interfaces based on client needs, not provider capabilities
3. ROLE-BASED INTERFACES: Create interfaces based on different user roles or use cases
4. COMPOSITION OVER INHERITANCE: Use composition to combine multiple focused interfaces
5. AVOID FAT INTERFACES: Don't create interfaces with too many unrelated methods

🔧 DESIGN PATTERNS THAT SUPPORT ISP:
- Adapter Pattern: Adapt fat interfaces to client needs
- Facade Pattern: Provide simplified interfaces to complex subsystems
- Strategy Pattern: Separate algorithms into focused interfaces
- Command Pattern: Encapsulate operations in focused command interfaces
- Observer Pattern: Separate notification concerns

💡 IMPLEMENTATION TECHNIQUES:
- Role-based interface design
- Composition over inheritance
- Multiple inheritance of interfaces (where supported)
- Interface adapters for legacy code
- Micro-interfaces for specific behaviors

🎪 BENEFITS IN PRACTICE:
- Easier testing (mock only what you need)
- Reduced coupling between components
- Better code organization and readability
- Easier to understand and maintain
- Supports parallel development
- Reduces the impact of interface changes
- Better adherence to Single Responsibility Principle

🚨 WARNING SIGNS OF ISP VIOLATIONS:
- Methods that throw "NotImplementedException"
- Empty method implementations
- Large interfaces with many unrelated methods
- Classes implementing interfaces they don't fully use
- Clients depending on methods they never call
*/

// --------------------------------/--------------------------------
