package com.example.demo.controller;

import com.example.demo.entity.User;
import com.example.demo.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    // Constructor Injection
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/test")
    public String test() {
        return "API is working";
    }


    // Register API
    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    //Login 
    @PostMapping("/login")
    public User loginUser(@RequestBody com.example.demo.dto.LoginRequest request) {
    return userService.loginUser(
            request.getEmail(),
            request.getPassword()
    );
}


}
