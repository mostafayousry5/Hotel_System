package com.myapp;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    @Override
    public void run(String... args) throws Exception {
        // 1. إضافة الغرف
        if (roomRepository.count() == 0) {
            roomRepository.save(new Room("101", "Single", 150.0, true));
            roomRepository.save(new Room("202", "Suite", 500.0, true));
        }

        // 2. إضافة حجز تجريبي
        if (reservationRepository.count() == 0) {
            reservationRepository.save(new Reservation(
                "Mostafa Client",   // الاسم
                "101",              // رقم الغرفة
                "2025-01-01",       // تاريخ الدخول
                "2025-01-07",       // تاريخ الخروج
                "Egyptian",         // الجنسية
                "29901011234567"    // الرقم القومي
            ));
            System.out.println("✅ Data Loaded Successfully!");
        }
    }
}