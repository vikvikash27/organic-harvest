let { orders, subscriptions, products } = require('../data');

const getOrders = (req, res) => {
    const { userId, isAdmin } = req.query;
    if (isAdmin === 'true') {
        res.status(200).json(orders);
    } else {
        res.status(200).json(orders.filter(o => o.userId === userId));
    }
};

const createOrder = (req, res) => {
    const { userId, items, deliveryAddress, subscriptionChoice } = req.body;
    
    const newOrder = {
        id: `order_${Date.now()}`,
        userId,
        items,
        total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        status: 'Pending',
        orderDate: new Date().toISOString(),
        deliveryAddress,
    };

    let newSubscription = null;
    if (subscriptionChoice) {
        newOrder.subscription = { frequency: subscriptionChoice };
        newSubscription = {
            id: `sub_${Date.now()}`,
            userId,
            items: items.map(item => ({ productId: item.id, quantity: item.quantity })),
            frequency: subscriptionChoice,
            nextDelivery: new Date(Date.now() + (subscriptionChoice === 'Daily' ? 1 : 7) * 24 * 60 * 60 * 1000).toISOString(),
            isActive: true,
        };
        subscriptions.push(newSubscription);
    }
    
    orders.unshift(newOrder);

    // Decrease stock
    items.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        if (product) {
            product.stock -= cartItem.quantity;
        }
    });

    res.status(201).json({ ...newOrder, newSubscription });
};

const updateOrderStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const orderIndex = orders.findIndex(o => o.id === id);
    if (orderIndex !== -1) {
        orders[orderIndex].status = status;
        res.status(200).json(orders[orderIndex]);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

module.exports = {
    getOrders,
    createOrder,
    updateOrderStatus,
};