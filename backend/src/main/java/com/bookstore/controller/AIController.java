package com.bookstore.controller;

import com.bookstore.ai.SummarizeRequest;
import com.bookstore.ai.SummarizeResponse;
import com.bookstore.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    @Autowired
    private AIService aiService;

    @PostMapping("/summarize")
    public ResponseEntity<SummarizeResponse> summarize(@RequestBody SummarizeRequest request) {
        if (request.getText() == null) {
            return ResponseEntity.badRequest().build();
        }
        String summary = aiService.summarize(request.getText());
        SummarizeResponse response = new SummarizeResponse(summary);
        return ResponseEntity.ok(response);
    }
}
