
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/agriapp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


const User = mongoose.model('User', new mongoose.Schema({
    username: String,
    password: String,
}));

const Contact = mongoose.model('Contact', new mongoose.Schema({
    name: String,
    email: String,
    message: String,
}));


app.post('/login', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.json({ message: 'Login saved!' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save login' });
    }
});

app.post('/contact', async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();
        res.json({ message: 'Contact info saved!' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save contact info' });
    }
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
