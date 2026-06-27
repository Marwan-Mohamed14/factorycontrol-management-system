package com.example.factory.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WorkerController {
    @GetMapping("/worker/WorkerDashboard")
    public String showWorkerDashboard() {
        return "worker/WorkerDashboard";
    }
}
