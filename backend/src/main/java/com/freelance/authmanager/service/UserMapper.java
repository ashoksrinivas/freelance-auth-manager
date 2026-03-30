package com.freelance.authmanager.service;

import com.freelance.authmanager.dto.UserResponse;
import com.freelance.authmanager.model.AppUser;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class UserMapper {

    public UserResponse toResponse(AppUser user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        Set<String> roles = new HashSet<String>();
        user.getRoles().forEach(role -> roles.add(role.name()));
        response.setRoles(roles);
        return response;
    }
}
