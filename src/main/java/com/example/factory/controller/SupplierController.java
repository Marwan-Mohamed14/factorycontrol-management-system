package com.example.factory.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SupplierController {
    @GetMapping("/supplier/SupplierDashboard")
    public String showSupplierDashboard() {
        return "supplier/SupplierDashboard";
    }
}
