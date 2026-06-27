package com.example.factory.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ManagerController {
    @GetMapping("/manager/manager")
    public String showManagerDashboard() {
        return "manager/manager";
    }
}
