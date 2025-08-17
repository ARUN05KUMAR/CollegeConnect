package com.example.Student.service;

import com.example.Student.model.Details;
import com.example.Student.repository.DetailsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DetailsService {

    @Autowired
    private DetailsRepo detailsRepo;

    // Create or update a user
    public Details saveDetails(Details details) {
        return detailsRepo.save(details);
    }

    // Get all users
    public List<Details> getAllDetails() {
        return detailsRepo.findAll();
    }

    // Get user by ID
    public Optional<Details> getDetailsById(int id) {
        return detailsRepo.findById(id);
    }

    // Delete user by ID
    public void deleteDetails(int id) {
        detailsRepo.deleteById(id);
    }

    // Check if email exists
    public boolean emailExists(String email) {
        return detailsRepo.existsByEmail(email);
    }

    // Check if phone number exists
    public boolean phoneExists(String phnu) {
        return detailsRepo.existsByPhnu(phnu);
    }

    // Login or find user by email
    public Details getDetailsByEmail(String email) {
        return detailsRepo.findByEmail(email);
    }
}
