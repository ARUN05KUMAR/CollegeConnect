package com.example.Student.controller;

import com.example.Student.model.Details;
import com.example.Student.service.DetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/details")
public class DetailsController {

    @Autowired
    private DetailsService detailsService;
    
    @GetMapping("/")
    public ResponseEntity<List<Details>> getAllDetails(){
        List<Details> detailsList = detailsService.getAllDetails();
        if (detailsList.isEmpty()) {
            return ResponseEntity.noContent().build(); // 204 No Content if list empty
        }
        return ResponseEntity.ok(detailsList);
    }


    // ✅ Get by ID
    @GetMapping("/{id}")
    public ResponseEntity<Details> getDetailsById(@PathVariable int id) {
        Optional<Details> details = detailsService.getDetailsById(id);
        return details.map(ResponseEntity::ok)
                      .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Get by Email
    @GetMapping("/email/{email}")
    public ResponseEntity<Details> getDetailsByEmail(@PathVariable String email) {
        Details details = detailsService.getDetailsByEmail(email);
        return (details != null) ? ResponseEntity.ok(details)
                                 : ResponseEntity.notFound().build();
    }

    // ✅ Insert
    @PostMapping
    public ResponseEntity<Details> insertDetails(@RequestBody Details details) {
        Details saved = detailsService.saveDetails(details);
        return ResponseEntity.ok(saved);
    }

    // ✅ Update
    @PutMapping("/{id}")
    public ResponseEntity<Details> updateDetails(@PathVariable int id, @RequestBody Details updatedDetails) {
        Details updated = detailsService.saveDetails(updatedDetails);
        return (updated != null) ? ResponseEntity.ok(updated)
                                 : ResponseEntity.notFound().build();
    }

    // ✅ Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDetails(@PathVariable int id) {
        detailsService.deleteDetails(id);
        return ResponseEntity.noContent().build();
    }
}
