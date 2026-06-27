package com.example.factory.repositories;

import com.example.factory.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmployeeId(String employeeId);

    User findByEmail(String email);

    boolean existsByEmail(String email);
}