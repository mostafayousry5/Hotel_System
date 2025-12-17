package com.myapp;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // دالة جاهزة للبحث بالإيميل
    User findByEmail(String email);
}