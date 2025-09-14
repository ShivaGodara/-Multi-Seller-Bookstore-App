const { User, Book } = require('../models');

const seed = async () => {
  try {
    console.log('Starting database seeding...');

    // Create users
    const seller1 = await User.create({
      email: 'seller1@example.com',
      password: 'password123',
      name: 'John Seller',
      role: 'seller',
    });

    const seller2 = await User.create({
      email: 'seller2@example.com',
      password: 'password123',
      name: 'Jane Books',
      role: 'seller',
    });

    const buyer1 = await User.create({
      email: 'buyer1@example.com',
      password: 'password123',
      name: 'Alice Reader',
      role: 'buyer',
    });

    const buyer2 = await User.create({
      email: 'buyer2@example.com',
      password: 'password123',
      name: 'Bob Customer',
      role: 'buyer',
    });

    // Create books
    await Book.create({
      title: 'The Great Gatsby',
      description: 'A classic American novel about the Jazz Age and the American Dream.',
      price: 12.99,
      stock: 50,
      sellerId: seller1.id,
    });

    await Book.create({
      title: 'To Kill a Mockingbird',
      description: 'A gripping tale of racial injustice and childhood innocence.',
      price: 14.99,
      stock: 30,
      sellerId: seller1.id,
    });

    await Book.create({
      title: '1984',
      description: 'George Orwell\'s dystopian masterpiece about totalitarianism.',
      price: 13.99,
      stock: 25,
      sellerId: seller2.id,
    });

    console.log('Database seeding completed successfully!');
    console.log('Test accounts created:');
    console.log('Seller 1: seller1@example.com / password123');
    console.log('Seller 2: seller2@example.com / password123');
    console.log('Buyer 1: buyer1@example.com / password123');
    console.log('Buyer 2: buyer2@example.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seed();