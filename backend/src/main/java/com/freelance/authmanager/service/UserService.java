package com.freelance.authmanager.service;

import com.freelance.authmanager.dto.UserResponse;
import com.freelance.authmanager.model.AppUser;
import com.freelance.authmanager.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserService(UserRepository userRepository, UserMapper userMapper) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    public UserResponse getCurrentUser(Authentication authentication) {
        return userMapper.toResponse(findByEmail(authentication.getName()));
    }

    public List<UserResponse> getAllUsers() {
        List<UserResponse> responses = new ArrayList<UserResponse>();
        userRepository.findAll().forEach(user -> responses.add(userMapper.toResponse(user)));
        return responses;
    }

    public AppUser findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public AppUser findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public boolean isAdmin(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .anyMatch(authority -> "ROLE_ADMIN".equals(authority.getAuthority()));
    }
}
