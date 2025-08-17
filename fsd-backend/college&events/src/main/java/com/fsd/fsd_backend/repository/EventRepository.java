package com.fsd.fsd_backend.repository;

import com.fsd.fsd_backend.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event,Long> {

    List<Event> findByCollegeId(Long collegeId);

    List<Event> findByClosesOnAfter(LocalDate today);

    List<Event> findByCollegeIdAndDateAfter(Long collegeId, LocalDate today);

    List<Event> findByCollegeIdAndDateBefore(Long collegeId, LocalDate today);
}
