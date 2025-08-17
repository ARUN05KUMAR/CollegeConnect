package com.example.Student.model;

import jakarta.persistence.*;

@Entity
@Table(name = "details")
public class Details {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 10)
    private String gender;

    @Column(nullable = false, length = 150)
    private String clg;

    @Column
    private Integer age;

    @Column(length = 100)
    private String dept;

    @Column(length = 100)
    private String degree;

    @Column(unique = true, length = 15)
    private String phnu;

    @Column(unique = true, length = 150)
    private String email;

    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    // Constructor
    public Details() {}

    public Details(int id, String name, String gender, String clg, Integer age, String dept, String degree, String phnu, String email, String passwordHash) {
        this.id = id;
        this.name = name;
        this.gender = gender;
        this.clg = clg;
        this.age = age;
        this.dept = dept;
        this.degree = degree;
        this.phnu = phnu;
        this.email = email;
        this.passwordHash = passwordHash;
    }

    // Getters and Setters

    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public String getGender() {
        return gender;
    }
    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getClg() {
        return clg;
    }
    public void setClg(String clg) {
        this.clg = clg;
    }

    public Integer getAge() {
        return age;
    }
    public void setAge(Integer age) {
        this.age = age;
    }

    public String getDept() {
        return dept;
    }
    public void setDept(String dept) {
        this.dept = dept;
    }

    public String getDegree() {
        return degree;
    }
    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getPhnu() {
        return phnu;
    }
    public void setPhnu(String phnu) {
        this.phnu = phnu;
    }

    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }
    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }
}
