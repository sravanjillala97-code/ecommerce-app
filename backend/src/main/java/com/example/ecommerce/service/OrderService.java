package com.example.ecommerce.service;

import com.example.ecommerce.dto.OrderRequest;
import com.example.ecommerce.model.Order;
import com.example.ecommerce.model.OrderItem;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.repository.OrderRepository;
import com.example.ecommerce.repository.ProductRepository;
import com.ecommerce.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    
    @Autowired
    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }
    
    @Transactional
    public Order createOrder(OrderRequest orderRequest) {
        // Check if user exists
        if (!userRepository.existsByEmail(orderRequest.getCustomerEmail())) {
            throw new RuntimeException("User not registered. Please sign up before placing an order.");
        }

        Order order = new Order();
        order.setCustomerName(orderRequest.getCustomerName());
        order.setCustomerEmail(orderRequest.getCustomerEmail());
        order.setCustomerPhone(orderRequest.getCustomerPhone());
        order.setShippingAddress(orderRequest.getShippingAddress());
        order.setTotalAmount(orderRequest.getTotalAmount());

        // Add order items
        for (OrderRequest.OrderItemRequest itemRequest : orderRequest.getOrderItems()) {
            Optional<Product> product = productRepository.findById(itemRequest.getProductId());
            if (product.isPresent()) {
                Product p = product.get();
                OrderItem orderItem = new OrderItem(
                    p.getId(),
                    p.getName(),
                    itemRequest.getQuantity(),
                    itemRequest.getPrice()
                );
                order.addOrderItem(orderItem);

                // Update product stock
                p.setStock(p.getStock() - itemRequest.getQuantity());
                productRepository.save(p);
            }
        }

        return orderRepository.save(order);
    }
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

        public List<Order> getOrdersByCustomerEmail(String email) {
            return orderRepository.findByCustomerEmail(email);
        }
    
    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }
}
