package com.ecommerce.seller.controller;

import com.ecommerce.seller.dto.AdminLoginRequest;
import com.ecommerce.seller.dto.AdminUserDTO;
import com.ecommerce.seller.service.AdminAuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/seller/auth")
public class AdminAuthController {

    @Autowired
    private AdminAuthService adminAuthService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AdminLoginRequest request) {
        try {
            AdminUserDTO admin = adminAuthService.login(request);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("admin", admin);
            response.put("message", "Login successful");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }

    @GetMapping("/admin/{id}")
    public ResponseEntity<?> getAdminById(@PathVariable Long id) {
        return adminAuthService.getAdminById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verifyAuth(@RequestParam String email) {
        return adminAuthService.getAdminByEmail(email)
            .map(admin -> {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("admin", admin);
                return ResponseEntity.ok(response);
            })
            .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }
}
