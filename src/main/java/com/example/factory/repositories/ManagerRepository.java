// src/main/java/com/example/factory/repository/AnnouncementRepository.java
package com.example.factory.repositories;

import com.example.factory.model.Manager;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ManagerRepository extends JpaRepository<Manager, Long> {
}