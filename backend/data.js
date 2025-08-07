let products = [
  { id: 'prod_1', name: 'Organic Milk', description: 'Fresh, full-cream organic milk from grass-fed cows.', price: 2.50, stock: 150, imageUrl: 'https://picsum.photos/seed/milk/400/300', unit: '1 Litre' },
  { id: 'prod_2', name: 'Whole Wheat Bread', description: 'Soft and healthy whole wheat bread, baked fresh daily.', price: 3.00, stock: 80, imageUrl: 'https://picsum.photos/seed/bread/400/300', unit: '1 Loaf' },
  { id: 'prod_3', name: 'Free-Range Eggs', description: 'A dozen nutritious eggs from free-range chickens.', price: 4.50, stock: 200, imageUrl: 'https://picsum.photos/seed/eggs/400/300', unit: '12 Pack' },
  { id: 'prod_4', name: 'Natural Paneer', description: 'Creamy and soft paneer, made from pure milk.', price: 3.75, stock: 75, imageUrl: 'https://picsum.photos/seed/paneer/400/300', unit: '200g' },
  { id: 'prod_5', name: 'Fresh Yogurt', description: 'Thick and creamy natural yogurt with live cultures.', price: 2.00, stock: 120, imageUrl: 'https://picsum.photos/seed/yogurt/400/300', unit: '500g' },
  { id: 'prod_6', name: 'Organic Butter', description: 'Rich and flavorful butter made from organic cream.', price: 5.00, stock: 90, imageUrl: 'https://picsum.photos/seed/butter/400/300', unit: '250g' },
  { id: 'prod_7', name: 'Cold-Pressed Coconut Oil', description: '100% pure, cold-pressed virgin coconut oil.', price: 8.00, stock: 60, imageUrl: 'https://picsum.photos/seed/oil/400/300', unit: '500ml' },
  { id: 'prod_8', name: 'Organic Ghee', description: 'Pure cow ghee with a rich aroma and granular texture.', price: 10.00, stock: 50, imageUrl: 'https://picsum.photos/seed/ghee/400/300', unit: '500ml' }
];

const users = [
    { id: 'user_123', name: 'John Doe', phone: '1234567890', address: '123 Organic Lane, Farmville' },
    { id: 'admin_001', name: 'Admin', phone: '9876543210', address: '1 Admin Way, Control City', email: 'admin@organicharvest.com', password: 'admin123' }
];

let orders = [
    { id: 'order_1', userId: 'user_123', items: [{...products[0], quantity: 2}, {...products[2], quantity: 1}], total: 9.50, status: 'Delivered', orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), deliveryAddress: '123 Organic Lane, Farmville' },
    { id: 'order_2', userId: 'user_123', items: [{...products[1], quantity: 1}], total: 3.00, status: 'Out for Delivery', orderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), deliveryAddress: '123 Organic Lane, Farmville' },
];

let subscriptions = [
    { id: 'sub_1', userId: 'user_123', items: [{productId: 'prod_1', quantity: 1}], frequency: 'Daily', nextDelivery: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), isActive: true }
];

module.exports = {
    products,
    users,
    orders,
    subscriptions,
};