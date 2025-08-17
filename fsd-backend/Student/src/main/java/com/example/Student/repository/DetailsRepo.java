package com.example.Student.repository;

import com.example.Student.model.Details;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DetailsRepo extends JpaRepository<Details, Integer> {
	
    // Optional: Add custom query methods
    boolean existsByEmail(String email);
    boolean existsByPhnu(String phnu);

    Details findByEmail(String email); // Useful for login

}