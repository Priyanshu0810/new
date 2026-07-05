const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/school_management')
    .then(async () => {
        const users = await User.find({});
        console.log('--- ALL USERS IN DATABASE ---');
        users.forEach(u => {
            console.log(`Name: ${u.name} | Email: ${u.email} | Role: ${u.role} | ClassAssigned: ${u.classAssigned || 'N/A'}`);
        });
        process.exit(0);
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
