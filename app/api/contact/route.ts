import { NextResponse } from 'next/server';
// To connect to MongoDB, you would uncomment the following line:
// import { MongoClient } from 'mongodb';

// Connection URI for MongoDB.
// You should store this in an environment variable (e.g., process.env.MONGODB_URI).
// const uri = "your-mongodb-connection-string";
// const client = new MongoClient(uri);

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
    }

    // --- MONGODB INTEGRATION (COMMENTED OUT) ---
    // The following code is a template for connecting to MongoDB and inserting the data.
    // You will need to have a MongoDB Atlas cluster or a local instance running.

    /*
    await client.connect();
    const db = client.db("portfolio_db"); // Replace with your database name
    const collection = db.collection("messages"); // Replace with your collection name

    await collection.insertOne({
      name,
      email,
      message,
      submittedAt: new Date(),
    });

    await client.close();
    */

    // For now, we'll just log the data to the console and return a success message.
    console.log('Form submission received:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);

    return NextResponse.json({ message: 'Thank you for your message! I will get back to you soon.' }, { status: 200 });

  } catch (error) {
    console.error('Error handling form submission:', error);
    return NextResponse.json({ message: 'An error occurred while sending your message. Please try again later.' }, { status: 500 });
  }
}
