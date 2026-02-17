const { connectDb } = require('../config/db');
const User = require('../models/User');
const Post = require('../models/Post');

(async () => {
  await connectDb();
  const [creator] = await User.create([{ username: 'creator1', email: 'creator@demo.com', passwordHash: 'hashed', role: 'creator' }]);
  await Post.create({ authorId: creator._id, media: [{ url: 'https://cdn.demo/post1.jpg', type: 'image' }], caption: 'Hello #insta', hashtags: ['insta'] });
  console.log('Seed complete');
  process.exit(0);
})();
