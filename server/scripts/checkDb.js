require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');

async function check() {
  await mongoose.connect(process.env.MONGO_URI);
  const db = mongoose.connection.db;

  const collections = await db.listCollections().toArray();
  console.log('\n=== DATABASE: prepPilot ===');
  console.log('Collections:', collections.map(c => c.name).join(', '));

  for (const col of collections) {
    const count = await db.collection(col.name).countDocuments();
    console.log(`  ${col.name}: ${count} documents`);
  }

  // Your account specifically
  const user = await db.collection('users').findOne({ email: 'vu.241fao4797@gmail.com' });
  if (user) {
    const problems = await db.collection('problems').countDocuments({ user: user._id });
    console.log('\n=== YOUR ACCOUNT ===');
    console.log('Name:', user.name);
    console.log('Email:', user.email);
    console.log('Streak:', user.currentStreak || 0, '/ Best:', user.longestStreak || 0);
    console.log('Problems in Tracker:', problems);
    console.log('Last Active:', user.lastActiveDate || 'never');
  }

  process.exit(0);
}

check().catch(e => { console.error(e.message); process.exit(1); });
