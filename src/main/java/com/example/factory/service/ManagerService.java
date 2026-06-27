// src/main/java/com/example/factory/service/ManagerService.java
package com.example.factory.service;

import com.example.factory.model.Manager;
import com.example.factory.model.User;
import com.example.factory.repositories.ManagerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class ManagerService {

    private final ManagerRepository managerRepository;
    private final UserService userService;

    public ManagerService(ManagerRepository managerRepository, UserService userService) {
        this.managerRepository = managerRepository;
        this.userService = userService;
    }

    /** Retrieve all managers */
    public List<Manager> getAllManagers() {
        return managerRepository.findAll();
    }

    /** Find a manager by ID, or throw if not found */
    public Manager getManagerById(Long id) {
        return managerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Manager not found with id: " + id));
    }

    /** Create a new manager */

    public Manager createManager(Manager manager) {
        User u = manager.getUser();

        // delegate all user‐side validation & save to UserService
        // e.g. throws IllegalArgumentException on duplicates or missing fields
        User persisted = userService.saveUser(u);

        manager.setUser(persisted);
        return managerRepository.save(manager);
    }

    /** Update an existing manager */
    public Manager updateManager(Long id, Manager updated) {
        Manager existing = getManagerById(id);
        existing.setDepartment(updated.getDepartment());
        // if you need to update workers list, handle here
        return managerRepository.save(existing);
    }

    /** Delete a manager by ID */
    public void deleteManager(Long id) {
        if (!managerRepository.existsById(id)) {
            throw new IllegalArgumentException("Cannot delete: manager not found with id " + id);
        }
        managerRepository.deleteById(id);
    }
}
