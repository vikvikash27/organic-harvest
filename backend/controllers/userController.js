const { subscriptions } = require('../data');

const getSubscriptions = (req, res) => {
    const { userId, isAdmin } = req.query;
     if (isAdmin === 'true') {
        res.status(200).json(subscriptions);
    } else {
        res.status(200).json(subscriptions.filter(s => s.userId === userId));
    }
};

module.exports = {
    getSubscriptions,
};