package com.fsd.fsd_backend.controller;

import com.fsd.fsd_backend.entity.College;
import com.fsd.fsd_backend.entity.Event;
import com.fsd.fsd_backend.repository.CollegeRepository;
import com.fsd.fsd_backend.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/events")
public class EventController {

    @Autowired
    private final EventRepository eventRepository;
    @Autowired
    private final CollegeRepository collegeRepository;


    public EventController(EventRepository eventRepository, CollegeRepository collegeRepository) {
        this.eventRepository = eventRepository;
        this.collegeRepository = collegeRepository;
    }

    @GetMapping
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {
        return eventRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event, @RequestParam Long collegeId) {
        return collegeRepository.findById(collegeId)
                .map(college -> {
                    event.setCollege(college);
                    Event saved = eventRepository.save(event);
                    return ResponseEntity.ok(saved);
                })
                .orElseGet(() -> ResponseEntity.noContent().build());  // return 204 No Content if college not found
    }



    @PutMapping("/{id}")
    public ResponseEntity<?> updateEvent(@PathVariable Long id, @RequestBody Event eventDetails, @RequestParam Long collegeId) {
        return eventRepository.findById(id)
                .map(event -> {
                    event.setEventName(eventDetails.getEventName());
                    event.setEventType(eventDetails.getEventType());
                    event.setRegisteredCount(eventDetails.getRegisteredCount());
                    event.setImg_url(eventDetails.getImg_url());
                    event.setDate(eventDetails.getDate());
                    event.setTime(eventDetails.getTime());
                    event.setVenue(eventDetails.getVenue());
                    event.setRegistrationLink(eventDetails.getRegistrationLink());
                    event.setCoordinators(eventDetails.getCoordinators());
                    event.setContactNumber(eventDetails.getContactNumber());
                    event.setClosesOn(eventDetails.getClosesOn());

                    if (!Objects.equals(event.getCollege().getId(), collegeId)) {
                        College newCollege = collegeRepository.findById(collegeId)
                                .orElseThrow(() -> new RuntimeException("College not found with id: " + collegeId));
                        event.setCollege(newCollege);
                    }

                    Event updated = eventRepository.save(event);
                    return ResponseEntity.ok(updated);
                }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        if (eventRepository.existsById(id)) {
            eventRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/upcoming")
    public List<Event> getUpcomingEvents() {
        LocalDate today = LocalDate.now();
        return eventRepository.findByClosesOnAfter(today);
    }


    @GetMapping("/upcoming/college/{collegeId}")
    public ResponseEntity<?> getUpcomingEventsByCollege(@PathVariable Long collegeId) {
        if (!collegeRepository.existsById(collegeId)) {
            return ResponseEntity.badRequest().body("College not found with id: " + collegeId);
        }
        LocalDate today = LocalDate.now();
        List<Event> events = eventRepository.findByCollegeIdAndDateAfter(collegeId, today);
        return ResponseEntity.ok(events);
    }


    @GetMapping("/completed/college/{collegeId}")
    public ResponseEntity<?> getCompletedEventsByCollege(@PathVariable Long collegeId) {
        if (!collegeRepository.existsById(collegeId)) {
            return ResponseEntity.badRequest().body("College not found with id: " + collegeId);
        }
        LocalDate today = LocalDate.now();
        List<Event> events = eventRepository.findByCollegeIdAndDateBefore(collegeId, today);
        return ResponseEntity.ok(events);
    }

    // 4) Get all events by college id
    @GetMapping("/college/{collegeId}")
    public ResponseEntity<?> getAllEventsByCollege(@PathVariable Long collegeId) {
        if (!collegeRepository.existsById(collegeId)) {
            return ResponseEntity.badRequest().body("College not found with id: " + collegeId);
        }
        List<Event> events = eventRepository.findByCollegeId(collegeId);
        return ResponseEntity.ok(events);
    }
}


