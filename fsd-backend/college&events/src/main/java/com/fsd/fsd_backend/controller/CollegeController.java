package com.fsd.fsd_backend.controller;

import com.fsd.fsd_backend.repository.CollegeRepository;
import com.fsd.fsd_backend.entity.College;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/colleges")
public class CollegeController {

    @Autowired
    private final CollegeRepository collegeRepository;

    public CollegeController(CollegeRepository collegeRepository) {
        this.collegeRepository = collegeRepository;
    }

    @GetMapping
    public List<College> getAll() {
        return collegeRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<College> getById(@PathVariable Long id) {
        return collegeRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<College> getByEmail(@PathVariable String email) {
        return collegeRepository.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public College create(@RequestBody College college) {
        return collegeRepository.save(college);
    }

    @PutMapping("/{id}")
    public ResponseEntity<College> update(@PathVariable Long id, @RequestBody College collegeDetails) {
        return collegeRepository.findById(id).map(college -> {
            college.setCollegeName(collegeDetails.getCollegeName());
            college.setCollegeLogo(collegeDetails.getCollegeLogo());
            college.setCollegeType(collegeDetails.getCollegeType());
            college.setEstablishmentYear(collegeDetails.getEstablishmentYear());
            college.setAddress(collegeDetails.getAddress());
            college.setEmail(collegeDetails.getEmail());
            college.setPhoneNumber(collegeDetails.getPhoneNumber());
            college.setWebsiteUrl(collegeDetails.getWebsiteUrl());
            college.setAdminName(collegeDetails.getAdminName());
            college.setCollegeDescription(collegeDetails.getCollegeDescription());
            college.setAdminEmail(collegeDetails.getAdminEmail());
            college.setPassword(collegeDetails.getPassword());
            college.setAffiliationUnivName(collegeDetails.getAffiliationUnivName());
            college.setAffiliationNumber(collegeDetails.getAffiliationNumber());
            college.setApprovalAuthority(collegeDetails.getApprovalAuthority());
            college.setApprovalNumber(collegeDetails.getApprovalNumber());
            college.setUploadedDocUrl(collegeDetails.getUploadedDocUrl());

            College updated = collegeRepository.save(college);
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (collegeRepository.existsById(id)) {
            collegeRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
