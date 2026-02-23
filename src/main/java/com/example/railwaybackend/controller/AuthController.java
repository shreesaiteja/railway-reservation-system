package com.example.railwaybackend.controller;

import com.example.railwaybackend.model.User;
import com.example.railwaybackend.repository.UserRepository;
import com.example.railwaybackend.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@jakarta.validation.Valid @org.springframework.web.bind.annotation.RequestBody com.example.railwaybackend.controller.dto.AuthRequests.SignupRequest req) {
        if (userRepository.findByEmail(req.email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error","email_in_use", "message", "Email already in use"));
        }
        User u = new User(req.name, req.email, passwordEncoder.encode(req.password));
        User saved = userRepository.save(u);
        String token = jwtUtil.generateToken(saved.getId().toString());
        var body = Map.of("user", Map.of("id", saved.getId(), "name", saved.getName(), "email", saved.getEmail()));
        var cookie = org.springframework.http.ResponseCookie.from("RAILWAY_TOKEN", token)
                .httpOnly(true)
                .path("/")
                .maxAge(24 * 60 * 60)
                .sameSite("Lax")
                .build();
        return ResponseEntity.ok().header(org.springframework.http.HttpHeaders.SET_COOKIE, cookie.toString()).body(body);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@jakarta.validation.Valid @org.springframework.web.bind.annotation.RequestBody com.example.railwaybackend.controller.dto.AuthRequests.LoginRequest req) {
        var user = userRepository.findByEmail(req.email).orElse(null);
        if (user == null || !passwordEncoder.matches(req.password, user.getPassword())) {
            return ResponseEntity.status(401).body(Map.of("error","invalid_credentials","message","Invalid credentials"));
        }
        String token = jwtUtil.generateToken(user.getId().toString());
        var resp = Map.of("user", Map.of("id", user.getId(), "name", user.getName(), "email", user.getEmail()));
        var cookie = org.springframework.http.ResponseCookie.from("RAILWAY_TOKEN", token)
                .httpOnly(true)
                .path("/")
                .maxAge(24 * 60 * 60)
                .sameSite("Lax")
                .build();
        return ResponseEntity.ok().header(org.springframework.http.HttpHeaders.SET_COOKIE, cookie.toString()).body(resp);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        var cookie = org.springframework.http.ResponseCookie.from("RAILWAY_TOKEN", "")
                .httpOnly(true)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();
        return ResponseEntity.ok().header(org.springframework.http.HttpHeaders.SET_COOKIE, cookie.toString()).body(Map.of("ok", true));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(org.springframework.security.core.Authentication auth) {
        if (auth == null || auth.getName() == null) return ResponseEntity.status(401).build();
        Long userId;
        try { userId = Long.valueOf(auth.getName()); } catch (NumberFormatException ex) { return ResponseEntity.status(401).build(); }
        var user = userRepository.findById(userId).orElse(null);
        if (user == null) return ResponseEntity.status(404).build();
        return ResponseEntity.ok(Map.of("id", user.getId(), "name", user.getName(), "email", user.getEmail()));
    }
}