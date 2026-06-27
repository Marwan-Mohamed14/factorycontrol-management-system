package com.example.factory.controller;

import com.example.factory.model.User;
import com.example.factory.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import jakarta.servlet.http.HttpSession;

@Controller
@RequestMapping("/auth")
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private UserService userService;

    @GetMapping("/")
    public String showHomePage(Model model, @RequestParam(value = "error", required = false) String error) {
        if (error != null) {
            model.addAttribute("error", error);
            logger.warn("Login error: {}", error);
        } else {
            model.addAttribute("error", "");
        }
        return "index";
    }

    @GetMapping("/register")
    public String showRegistrationPage() {
        return "register";
    }

    @PostMapping("/register")
    public String registerUser(@RequestParam String employeeId,
                             @RequestParam String email,
                             @RequestParam String password,
                             @RequestParam String fullName,
                             @RequestParam String userType) {
        try {
            User user = new User();
            user.setEmployeeId(employeeId);
            user.setEmail(email);
            user.setPassword(password); // Note: In production, this should be encrypted
            user.setFullName(fullName);
            user.setUserType(userType);

            userService.saveUser(user);
            logger.info("New user registered: {} ({})", fullName, employeeId);
            return "redirect:/auth/?success=Registration successful";
        } catch (Exception e) {
            logger.error("Registration failed for employee ID: {}", employeeId, e);
            return "redirect:/auth/register?error=Registration failed";
        }
    }

    @GetMapping("/success")
    public String handleSuccess(HttpSession session) {
        String username = org.springframework.security.core.context.SecurityContextHolder.getContext()
            .getAuthentication().getName();
        logger.debug("Processing success for username: {}", username);
        User user = userService.findByEmployeeIdOrEmail(username);
        if (user == null) {
            logger.warn("No user found for username: {}", username);
            return "redirect:/auth/?error=User not found";
        }

        session.setAttribute("user", user);
        session.setAttribute("loginType", user.getUserType().toLowerCase());
        String userType = user.getUserType().toLowerCase();
        logger.info("Redirecting {} user {} to appropriate dashboard", userType, user.getEmployeeId());

        switch (userType) {
            case "admin":
                return "redirect:/admin/dashboard";
            case "worker":
                return "redirect:/worker/WorkerDashboard";
            case "supplier":
                return "redirect:/supplier/SupplierDashboard";
            case "manager":
                return "redirect:/manager/manager";
            default:
                logger.warn("Unknown user type '{}' for employee ID: {}", userType, user.getEmployeeId());
                return "redirect:/auth/?error=Invalid user type";
        }
    }

    @GetMapping("/logout")
    public String logout(HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user != null) {
            logger.info("Logging out user: {} ({})", user.getFullName(), user.getEmployeeId());
        }
        session.invalidate();
        return "redirect:/auth/";
    }
}