package com.ecommerce.app.controller;

import com.ecommerce.app.model.Order;
import com.ecommerce.app.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/place/{username}")
    public String placeOrder(@PathVariable String username) {
        return orderService.placeOrderFromCart(username);
    }

    @GetMapping("/{username}")
    public List<Order> getOrders(@PathVariable String username) {
        return orderService.getOrders(username);
    }
}