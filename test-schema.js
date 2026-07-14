const db = require('better-sqlite3')('./dev.db');
console.log("User table:");
console.log(db.prepare("PRAGMA table_info(User)").all());
console.log("\nGradeSection table:");
console.log(db.prepare("PRAGMA table_info(GradeSection)").all());
console.log("\nSubject table:");
console.log(db.prepare("PRAGMA table_info(Subject)").all());
console.log("\nTeacherAssignment table:");
try { console.log(db.prepare("PRAGMA table_info(TeacherAssignment)").all()); } catch(e){}
