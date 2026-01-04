package com.ecommerce.seller.controller;

import com.ecommerce.seller.dto.DashboardStatsDTO;
import com.ecommerce.seller.service.OrderService;
import com.ecommerce.seller.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/seller/dashboard")
public class DashboardController {

    @Autowired
    private ProductService productService;

    @Autowired
    private OrderService orderService;

    @GetMapping("/stats")
    public DashboardStatsDTO getDashboardStats() {
        return new DashboardStatsDTO(
                productService.getTotalProductCount(),
                orderService.getTotalOrderCount(),
                orderService.getPendingOrderCount(),
                orderService.getTotalRevenue()
        );
    }
}
