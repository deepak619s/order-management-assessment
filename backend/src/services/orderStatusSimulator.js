
export function simulateOrderStatus(order) {
  const statuses = ['Preparing', 'Out for Delivery', 'Delivered'];
  let index = 0;
  const interval = setInterval(() => {
    order.status = statuses[index++];
    if (index === statuses.length) clearInterval(interval);
  }, 5000);
}
