package com.hospital.hms.repository;
import com.hospital.hms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Email se user find karne ke liye (Login ke waqt kaam aayega)
    Optional<User> findByEmail(String email);

    // Check karne ke liye ke email pehle se exist karti hai ya nahi
    Boolean existsByEmail(String email);
}