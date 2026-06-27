package com.example.factory.controller;

import com.example.factory.model.Manager;
import com.example.factory.model.User;
import com.example.factory.service.ManagerService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class AdminController {

    private final ManagerService managerService;

    public AdminController(ManagerService managerService) {
        this.managerService = managerService;
    }

    @GetMapping("/admin/dashboard")
    public String showAdminDashboard(Model model) {
        Manager blank = new Manager();
        blank.setUser(new User());
        model.addAttribute("manager", blank);
        return "admin/dashboard";
    }

    @PostMapping("/admin/managers/create")
    public String saveManager(@ModelAttribute Manager manager) {
        managerService.createManager(manager);
        return "redirect:/admin/dashboard";
    }

    @GetMapping("/{id}/edit")
    public String showEditForm(@PathVariable Long id, Model model) {
        Manager mgr = managerService.getManagerById(id);
        model.addAttribute("manager", mgr);
        return "admin/manager/form";
    }

    @PostMapping("/{id}/delete")
    public String deleteManager(@PathVariable Long id) {
        managerService.deleteManager(id);
        return "redirect:/admin/managers";
    }

}