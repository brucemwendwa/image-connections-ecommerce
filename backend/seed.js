import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Product from './models/Product.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@imageconnections.com',
      password: '123456',
      role: 'admin',
    });
    console.log('👤 Admin user created:', adminUser.email);

    // Create regular user
    const regularUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: '123456',
      role: 'user',
    });
    console.log('👤 Test user created:', regularUser.email);

    // Sample products - Smartphones
    const smartphones = await Product.create([
      {
        name: 'iPhone 15 Pro Max',
        description:
          'Latest flagship iPhone with A17 Pro chip, advanced camera system, and titanium design',
        price: 1199,
        category: 'Smartphones',
        image:
          'https://via.placeholder.com/400x400?text=iPhone+15+Pro+Max',
        stock: 15,
        createdBy: adminUser._id,
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description:
          'Premium Android flagship with 200MP camera, 6.8" display, and S Pen',
        price: 1299,
        category: 'Smartphones',
        image:
          'https://via.placeholder.com/400x400?text=Galaxy+S24+Ultra',
        stock: 12,
        createdBy: adminUser._id,
      },
      {
        name: 'Google Pixel 8 Pro',
        description:
          'AI-powered smartphone with exceptional computational photography',
        price: 999,
        category: 'Smartphones',
        image:
          'https://via.placeholder.com/400x400?text=Pixel+8+Pro',
        stock: 20,
        createdBy: adminUser._id,
      },
      {
        name: 'OnePlus 12',
        description: 'Fast charging, smooth performance, and clean OS',
        price: 799,
        category: 'Smartphones',
        image: 'https://via.placeholder.com/400x400?text=OnePlus+12',
        stock: 18,
        createdBy: adminUser._id,
      },
    ]);
    console.log('📱 Created 4 smartphone products');

    // Sample products - Accessories
    const accessories = await Product.create([
      {
        name: 'Premium Wireless Earbuds',
        description: 'Noise-canceling earbuds with 8-hour battery life',
        price: 199,
        category: 'Accessories',
        image:
          'https://via.placeholder.com/400x400?text=Wireless+Earbuds',
        stock: 50,
        createdBy: adminUser._id,
      },
      {
        name: 'Ultra Fast Charger 65W',
        description: 'Charges your phone to 80% in 15 minutes',
        price: 79,
        category: 'Accessories',
        image:
          'https://via.placeholder.com/400x400?text=Fast+Charger',
        stock: 40,
        createdBy: adminUser._id,
      },
      {
        name: 'Phone Case Pro',
        description: 'Military-grade protection with premium materials',
        price: 49,
        category: 'Accessories',
        image:
          'https://via.placeholder.com/400x400?text=Phone+Case',
        stock: 100,
        createdBy: adminUser._id,
      },
      {
        name: 'Tempered Glass Screen Protector',
        description: '9H hardness, crystal clear visibility',
        price: 19,
        category: 'Accessories',
        image:
          'https://via.placeholder.com/400x400?text=Screen+Protector',
        stock: 150,
        createdBy: adminUser._id,
      },
      {
        name: 'Magnetic Car Mount',
        description: 'Secure phone mounting for any dashboard',
        price: 39,
        category: 'Accessories',
        image:
          'https://via.placeholder.com/400x400?text=Car+Mount',
        stock: 60,
        createdBy: adminUser._id,
      },
    ]);
    console.log('🎧 Created 5 accessory products');

    console.log('\n✨ Database seeded successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin:  admin@imageconnections.com / 123456');
    console.log('   User:   test@example.com / 123456');
    console.log('\n💡 Total products created:', smartphones.length + accessories.length);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
