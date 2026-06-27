package com.example.factory.service;

import com.example.factory.model.User;
import com.example.factory.repositories.UserRepository;

import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private static final Logger logger = LoggerFactory.getLogger(UserService.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    public User findByEmployeeIdOrEmail(String identifier) {
        logger.info("Looking up user by identifier: {}", identifier);

        User user = userRepository.findByEmployeeId(identifier);
        if (user == null && identifier.contains("@")) {
            logger.info("No user found with employee ID, trying email lookup: {}", identifier);
            user = userRepository.findByEmail(identifier);
        }

        if (user == null) {
            logger.warn("No user found with employee ID or email: {}", identifier);
        } else {
            logger.debug("Found user: {}", user.toString());
        }

        return user;
    }

    public User saveUser(User user) {
        if (user.getFullName() == null || user.getEmail() == null) {
            throw new IllegalArgumentException("Full name and email are required");
        }
        // 2) duplicate‐email check
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new IllegalArgumentException("That email is already registered");
        }
        // Encode the password before saving
        String empId = "EMP-"
                + UUID.randomUUID().toString()
                        .substring(0, 8)
                        .toUpperCase();
        user.setEmployeeId(empId);

        // 4) set type and a random password
        user.setUserType("manager");
        String pwd = user.getPassword();
        user.setPassword(passwordEncoder.encode(pwd));

        // 5) save & return
        return userRepository.save(user);
    }

}
