require('dotenv').config();
const mongoose = require('mongoose');
const prompt = require('prompt-sync')();
const Customer = require('./models/customer');

// Connecting to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('Connected to MongoDB');
    runApp(); // Start the CRM
  })
  .catch(err => {
    console.error('Error connecting to MongoDB', err);
  });

// Main App Loop
async function runApp() {
  console.log('\n Welcome to the Terminal CRM');

  let running = true;

  while (running) {
    console.log('\nWhat would you like to do?\n');
    console.log('  1. Create a customer');
    console.log('  2. View all customers');
    console.log('  3. Update a customer');
    console.log('  4. Delete a customer');
    console.log('  5. Quit');

    const choice = prompt('\nNumber of action to run: ');

    switch (choice) {
      case '1':
        await createCustomer();
        break;
      case '2':
        await viewCustomers();
        break;
      case '3':
        await updateCustomer();
        break;
      case '4':
        await deleteCustomer();
        break;
      case '5':
        console.log('\n👋 Exiting the application. Goodbye!');
        await mongoose.connection.close(); 
        console.log('✅ MongoDB connection closed.');
        running = false;
        break;
      default:
        console.log('\n Invalid choice. Please enter a number between 1 and 5.');
    }
  }
}

//creating
async function createCustomer() {
  console.log('\nCreating a new customer...');
  const name = prompt('Enter customer name: ');
  const age = parseInt(prompt('Enter customer age: '), 10);

  try {
    const customer = new Customer({ name, age });
    await customer.save();
    console.log(' Customer created successfully!');
  } catch (err) {
    console.error(' Error creating customer:', err.message);
  }
}

//view
async function viewCustomers() {
  console.log('\nViewing all customers...');
  try {
    const customers = await Customer.find();
    if (customers.length === 0) {
      console.log(' No customers found.');
    } else {
      customers.forEach(customer => {
        console.log(`id: ${customer._id} -- Name: ${customer.name}, Age: ${customer.age}`);
      });
    }
  } catch (err) {
    console.error(' Error fetching customers:', err.message);
  }
}

//update
async function updateCustomer() {
  console.log('\nUpdating a customer...');

  const customers = await Customer.find();
  if (customers.length === 0) {
    console.log(' No customers available to update.');
    return;
  }

  customers.forEach(customer => {
    console.log(`id: ${customer._id} -- Name: ${customer.name}, Age: ${customer.age}`);
  });

  const id = prompt('\nCopy and paste the id of the customer to update: ');

  const name = prompt("What is the customer's new name? ");
  const age = parseInt(prompt("What is the customer's new age? "), 10);

  try {
    const result = await Customer.findByIdAndUpdate(id, { name, age }, { new: true });
    if (result) {
      console.log(' Customer updated successfully!');
    } else {
      console.log(' No customer found with that ID.');
    }
  } catch (err) {
    console.error(' Error updating customer:', err.message);
  }
}

//delete
async function deleteCustomer() {
  console.log('\nDeleting a customer...');

  const customers = await Customer.find();
  if (customers.length === 0) {
    console.log(' No customers available to delete.');
    return;
  }

  customers.forEach(customer => {
    console.log(`id: ${customer._id} -- Name: ${customer.name}, Age: ${customer.age}`);
  });

  const id = prompt('\nCopy and paste the id of the customer to delete: ');

  try {
    const result = await Customer.findByIdAndDelete(id);
    if (result) {
      console.log(' Customer deleted successfully!');
    } else {
      console.log(' No customer found with that ID.');
    }
  } catch (err) {
    console.error(' Error deleting customer:', err.message);
  }
}
