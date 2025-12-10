const mongoose = require("mongoose");

const Student = require('./models/Student');
const Teacher = require('./models/Teacher');
const Question = require('./models/Question');
const Feedback = require('./models/Feedback');
const Submission = require('./models/Submission');
const Notification = require('./models/Notification');

async function checkData() {
  try {
    await mongoose.connect("mongodb://localhost:27017/studentFeedbackPortal");
    console.log('Connected to database');

    console.log('\n=== STUDENTS ===');
    const students = await Student.find({});
    console.log(`Total students: ${students.length}`);
    students.forEach(student => console.log(student));

    console.log('\n=== TEACHERS ===');
    const teachers = await Teacher.find({});
    console.log(`Total teachers: ${teachers.length}`);
    teachers.forEach(teacher => console.log(teacher));

    console.log('\n=== QUESTIONS ===');
    const questions = await Question.find({});
    console.log(`Total questions: ${questions.length}`);
    questions.forEach(question => console.log(question));

    console.log('\n=== FEEDBACKS ===');
    const feedbacks = await Feedback.find({});
    console.log(`Total feedbacks: ${feedbacks.length}`);
    feedbacks.forEach(feedback => console.log(feedback));

    console.log('\n=== SUBMISSIONS ===');
    const submissions = await Submission.find({});
    console.log(`Total submissions: ${submissions.length}`);
    submissions.forEach(submission => console.log(submission));

    console.log('\n=== NOTIFICATIONS ===');
    const notifications = await Notification.find({});
    console.log(`Total notifications: ${notifications.length}`);
    notifications.forEach(notification => console.log(notification));

    await mongoose.disconnect();
    console.log('\nDisconnected from database');
  } catch (error) {
    console.error('Error:', error);
  }
}

checkData();
