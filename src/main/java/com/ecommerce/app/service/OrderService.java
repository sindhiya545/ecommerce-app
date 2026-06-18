package com.ecommerce.app.service;

import com.ecommerce.app.model.Order;
import com.ecommerce.app.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    // PLACE ORDER (simple version)
    public String placeOrderFromCart(String username) {

        Order order = new Order();
        order.setUsername(username);
        order.setStatus("PLACED");

        orderRepository.save(order);

        return "Order placed successfully";
    }

    // GET ORDER HISTORY
    public List<Order> getOrders(String username) {
        return orderRepository.findByUsername(username);
    }
}