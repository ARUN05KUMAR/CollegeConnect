package com.fsd.fsd_backend.repository;

import com.fsd.fsd_backend.entity.College;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CollegeRepository extends JpaRepository<College, Long> {

    // Add this line to support finding by email
    Optional<College> findByEmail(String email);

}
