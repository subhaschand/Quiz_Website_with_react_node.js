const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Quiz = require('./models/Quiz');
const User = require('./models/User');

async function run(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quiz-app');
  console.log('Connected to DB for seeding');

  // Ensure we have a dummy author user
  let author = await User.findOne({ email: 'seed@author.local' });
  if (!author){
    author = new User({ username: 'seed-author', email: 'seed@author.local', password: 'irrelevant' });
    await author.save();
  }

  // Create 5 quizzes with 20 questions each
  const quizCount = await Quiz.countDocuments({ title: /Seed Quiz/ });
  if (quizCount >= 5) {
    console.log('Seed quizzes already present. Exiting.');
    process.exit(0);
  }

  for (let q=1;q<=5;q++){
    const questions = [];
    for (let i=1;i<=20;i++){
      const correct = i % 4; // 0..3
      questions.push({
        text: `Question ${i} for Seed Quiz ${q}: What is ${i} + ${q}?`,
        options: [
          `${i+q}`,
          `${i+q+1}`,
          `${i+q+2}`,
          `${i+q+3}`
        ],
        correctIndex: correct
      })
    }

    const quiz = new Quiz({
      title: `Seed Quiz ${q}`,
      description: `This is seed quiz number ${q} with 20 questions.`,
      questions,
      author: author._id,
      public: true
    });

    await quiz.save();
    console.log('Created', quiz.title);
  }

  console.log('Seeding complete');
  process.exit(0);
}

run().catch(err=>{ console.error(err); process.exit(1) });
