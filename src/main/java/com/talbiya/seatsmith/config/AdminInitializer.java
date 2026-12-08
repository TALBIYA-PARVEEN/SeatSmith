
package com.talbiya.seatsmith.config;

import com.talbiya.seatsmith.entity.User;
import com.talbiya.seatsmith.entity.Role;
import com.talbiya.seatsmith.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            String adminEmail = "admin@seatsmith.com";
            String adminPassword = "Admin@123";

            if (!userRepository.existsByEmail(adminEmail)) {

                User admin = new User();

                admin.setName("SeatSmith Admin");
                admin.setEmail(adminEmail);
                admin.setPassword(
                        passwordEncoder.encode(adminPassword)
                );
                admin.setRole(Role.ADMIN);

                userRepository.save(admin);

                System.out.println("Admin account created successfully!");
            } else {
                System.out.println("Admin account already exists.");
            }
        };
    }
}

