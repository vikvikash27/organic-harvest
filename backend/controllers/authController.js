const { users } = require('../data');

const login = (req, res) => {
    const { phone } = req.body;
    // In a real app, you would verify the phone and OTP with Firebase Auth
    const user = users.find(u => u.phone === phone && u.id.startsWith('user'));
    
    if (user) {
        res.status(200).json({
            message: 'Login successful',
            user: { id: user.id, name: user.name, phone: user.phone, address: user.address },
            isAdmin: false,
        });
    } else {
        // For the demo, we'll auto-create a user if they don't exist
        const newUser = {
            id: `user_${Date.now()}`,
            name: 'New User',
            phone: phone,
            address: 'Please update your address'
        };
        users.push(newUser);
        res.status(200).json({
            message: 'Login successful',
            user: newUser,
            isAdmin: false,
        });
    }
};

const adminLogin = (req, res) => {
    const { email, password } = req.body;
    const adminUser = users.find(u => u.email === email && u.password === password);

    if (adminUser) {
        res.status(200).json({
            message: 'Admin login successful',
            user: { id: adminUser.id, name: adminUser.name, phone: adminUser.phone, address: adminUser.address },
            isAdmin: true,
        });
    } else {
        res.status(401).json({ message: 'Invalid admin credentials' });
    }
};

module.exports = {
    login,
    adminLogin,
};