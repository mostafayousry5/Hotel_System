package com.myapp;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map; // عشان نستقبل البيانات

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // 1. تسجيل حساب جديد
    @PostMapping("/register")
    public String registerUser(@RequestBody User user) {
        // نتأكد إن الإيميل مش موجود قبل كده
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return "Error: Email already exists!";
        }
        userRepository.save(user);
        return "Success: User registered!";
    }

    // 2. تسجيل الدخول
    @PostMapping("/login")
    public String loginUser(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String password = loginData.get("password");

        User user = userRepository.findByEmail(email);

        if (user != null && user.getPassword().equals(password)) {
            return "Success: Login successful!";
        } else {
            return "Error: Invalid email or password!";
        }
    }
    // رابط يرجع كل المستخدمين للمدير
    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}