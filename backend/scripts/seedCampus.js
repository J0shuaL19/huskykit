const { connectDatabase, closeDatabase } = require('../src/db/client');

const TOPICS = ['housing', 'commuting', 'food', 'activities'];
const NEIGHBORHOODS = [
  'Fenway',
  'Mission Hill',
  'Back Bay',
  'Allston',
  'Cambridge',
  'Roxbury',
  'South End',
  'Downtown',
  'East Boston',
  'Brookline',
];
const BUDGET_LEVELS = ['low', 'medium', 'high'];

const suggestions = {
  housing: [
    'Comparing rentals',
    'I compared the full cost of two apartments after including utilities and laundry.',
    'Ask which bills are included before comparing monthly totals.',
  ],
  commuting: [
    'Planning a commute',
    'I tested my commute at the time of my first class. The transfer added more time than the walk.',
    'Check the return trip after evening classes and plan a backup route.',
  ],
  food: [
    'Finding lunch between classes',
    'I timed the line and the walk back to class before making this my regular lunch stop.',
    'Compare the full meal price and check opening hours before leaving campus.',
  ],
  activities: [
    'Making time for local events',
    'Our group checked the last train home before signing up for an evening event.',
    'Confirm registration and choose a meeting spot before you go.',
  ],
};
function buildCampusPosts(count = 1000) {
  return Array.from({ length: count }, (_, index) => {
    const topic = TOPICS[index % TOPICS.length];
    const neighborhood = NEIGHBORHOODS[Math.floor(index / TOPICS.length) % NEIGHBORHOODS.length];
    const budgetLevel =
      BUDGET_LEVELS[
        Math.floor(index / (TOPICS.length * NEIGHBORHOODS.length)) % BUDGET_LEVELS.length
      ];
    const [title, body, tips] = suggestions[topic];
    const date = new Date(Date.UTC(2026, 0, 1 + (index % 180)));

    return {
      seedKey: 'campus-v1-' + String(index + 1).padStart(4, '0'),
      isSynthetic: true,
      title: title + ' in ' + neighborhood + ' — demo ' + (index + 1),
      topic,
      neighborhood,
      budgetLevel,
      location: neighborhood + ', Boston area',
      body,
      tips,
      author: 'HuskyKit Demo',
      createdAt: date,
      updatedAt: date,
    };
  });
}

async function seedCampus() {
  const database = await connectDatabase();
  try {
    const collection = database.collection('campusPosts');
    await collection.createIndex(
      { seedKey: 1 },
      { unique: true, partialFilterExpression: { seedKey: { $exists: true } } },
    );

    let inserted = 0;
    const posts = buildCampusPosts();
    for (let offset = 0; offset < posts.length; offset += 250) {
      const operations = posts.slice(offset, offset + 250).map((post) => ({
        updateOne: {
          filter: { seedKey: post.seedKey },
          update: { $setOnInsert: post },
          upsert: true,
        },
      }));
      const result = await collection.bulkWrite(operations);
      inserted += result.upsertedCount;
    }
    console.log('Campus demo posts inserted: ' + inserted);
    console.log(
      'Campus demo posts in database: ' + (await collection.countDocuments({ isSynthetic: true })),
    );
  } finally {
    await closeDatabase();
  }
}

if (require.main === module) {
  seedCampus().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { buildCampusPosts };
