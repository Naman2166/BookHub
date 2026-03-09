package com.bookstore;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BookStoreApplication {

    public static void main(String[] args) {
        // Load COHERE_API_KEY from backend/.env (beginner-friendly)
        try {
            Dotenv dotenv = Dotenv.configure()
                    .ignoreIfMissing()
                    .load();
            String key = dotenv.get("COHERE_API_KEY");
            if (key != null && !key.trim().isEmpty()) {
                System.setProperty("COHERE_API_KEY", key.trim());
            }
        } catch (Exception e) {
            // ignore if .env is not present
        }

        SpringApplication.run(BookStoreApplication.class, args);
    }
}
