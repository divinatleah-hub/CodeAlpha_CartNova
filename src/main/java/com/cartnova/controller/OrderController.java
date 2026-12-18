
package com.cartnova.controller;

import com.cartnova.entity.Order;
import com.cartnova.repository.OrderRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderRepository orderRepository;

    public OrderController(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody Order order) {

        if (order.getCustomerName() == null ||
            order.getCustomerName().isBlank() ||
            order.getEmail() == null ||
            order.getEmail().isBlank() ||
            order.getPhone() == null ||
            order.getPhone().isBlank() ||
            order.getAddress() == null ||
            order.getAddress().isBlank() ||
            order.getCity() == null ||
            order.getCity().isBlank() ||
            order.getPincode() == null ||
            order.getPincode().isBlank() ||
            order.getTotalAmount() == null ||
            order.getTotalAmount() <= 0) {

            return ResponseEntity.badRequest().build();
        }

        order.setOrderNumber("CN-" + UUID.randomUUID()
                .toString().substring(0, 8).toUpperCase());

        order.setStatus("PLACED");

        Order savedOrder = orderRepository.save(order);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedOrder);
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
