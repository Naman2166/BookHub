package com.bookstore.service;

import com.bookstore.model.User;
import com.bookstore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public User signup(String username, String password) {
        if (username == null || username.trim().isEmpty()) {
            throw new IllegalArgumentException("Username is required");
        }
        if (password == null || password.trim().isEmpty()) {
            throw new IllegalArgumentException("Password is required");
        }

        String cleanUsername = username.trim();

        if (userRepository.existsByUsername(cleanUsername)) {
            throw new IllegalArgumentException("Username already exists");
        }

        User user = new User();
        user.setUsername(cleanUsername);
        user.setPasswordHash(encoder.encode(password));
        return userRepository.save(user);
    }

    public User login(String username, String password) {
        if (username == null || password == null) {
            throw new IllegalArgumentException("Username and password are required");
        }

        Optional<User> optionalUser = userRepository.findByUsername(username.trim());
        if (!optionalUser.isPresent()) {
            throw new IllegalArgumentException("Invalid username or password");
        }

        User user = optionalUser.get();
        boolean ok = encoder.matches(password, user.getPasswordHash());
        if (!ok) {
            throw new IllegalArgumentException("Invalid username or password");
        }
        return user;
    }
}

