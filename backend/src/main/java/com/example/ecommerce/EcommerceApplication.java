package com.example.ecommerce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"com.example.ecommerce", "com.ecommerce.backend"})
@EntityScan(basePackages = {"com.example.ecommerce.model", "com.ecommerce.backend.model"})
@EnableJpaRepositories(basePackages = {"com.example.ecommerce.repository", "com.ecommerce.backend.repository"})
public class EcommerceApplication {
    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
    }
}
