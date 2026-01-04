package com.ecommerce.seller.service;

import com.ecommerce.seller.dto.AdminLoginRequest;
import com.ecommerce.seller.dto.AdminUserDTO;
import com.ecommerce.seller.model.AdminUser;
import com.ecommerce.seller.repository.AdminUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdminAuthService {

    @Autowired
    private AdminUserRepository adminUserRepository;

    public AdminUserDTO login(AdminLoginRequest request) {
        Optional<AdminUser> adminOpt = adminUserRepository.findByEmail(request.getEmail());
        
        if (!adminOpt.isPresent()) {
            throw new RuntimeException("Invalid email or password");
        }

        AdminUser admin = adminOpt.get();
        
        // In production, compare hashed passwords!
        if (!admin.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return convertToDTO(admin);
    }

    public Optional<AdminUserDTO> getAdminById(Long id) {
        return adminUserRepository.findById(id).map(this::convertToDTO);
    }

    public Optional<AdminUserDTO> getAdminByEmail(String email) {
        return adminUserRepository.findByEmail(email).map(this::convertToDTO);
    }

    private AdminUserDTO convertToDTO(AdminUser admin) {
        return new AdminUserDTO(
            admin.getId(),
            admin.getUsername(),
            admin.getEmail(),
            admin.getFullName(),
            admin.getRole()
        );
    }
}
