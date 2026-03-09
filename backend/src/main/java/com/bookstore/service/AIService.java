package com.bookstore.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.ResourceAccessException;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AIService {

    @Value("${cohere.api.key}")
    private String apiKey;

    @Value("${cohere.api.url:https://production.api.cohere.com/v2/chat}")
    private String cohereUrl;

    @Value("${cohere.model:command}")
    private String model;

    public String summarize(String text) {
        if (text == null || text.trim().isEmpty()) {
            return "";
        }

        if (apiKey == null || apiKey.trim().isEmpty()) {
            throw new RuntimeException("Cohere API key is missing. Set COHERE_API_KEY and restart backend.");
        }

        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);
        headers.add("Accept", "application/json");
        headers.add("User-Agent", "BookHub-CollegeProject/1.0");

        // v2 chat API request (simple prompt for summarization)
        Map<String, Object> body = new HashMap<>();
        body.put("model", model);

        List<Map<String, Object>> messages = new ArrayList<>();
        Map<String, Object> msg = new HashMap<>();
        msg.put("role", "user");
        // Cohere v2 expects content blocks
        List<Map<String, Object>> contentBlocks = new ArrayList<>();
        Map<String, Object> block = new HashMap<>();
        block.put("type", "text");
        block.put("text", "Summarize this text in 3-4 lines:\n\n" + text);
        contentBlocks.add(block);
        msg.put("content", contentBlocks);
        messages.add(msg);

        body.put("messages", messages);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<Map> response = restTemplate.exchange(
                    cohereUrl,
                    HttpMethod.POST,
                    entity,
                    Map.class
            );

            Map data = response.getBody();
            String summary = extractSummaryFromChatResponse(data);
            if (summary != null && !summary.trim().isEmpty()) {
                return summary.trim();
            }

            return text;
        } catch (ResourceAccessException e) {
            Throwable cause = e.getCause();
            String causeMsg = cause == null ? "" : (" (" + cause.getClass().getSimpleName() + ": " + cause.getMessage() + ")");
            throw new RuntimeException("Cohere API network error: " + e.getMessage() + causeMsg);
        } catch (RestClientException e) {
            throw new RuntimeException("Cohere API failed: " + e.getMessage());
        }
    }

    private String extractSummaryFromChatResponse(Map data) {
        if (data == null) return null;

        // expected: message.content[0].text
        Object messageObj = data.get("message");
        if (!(messageObj instanceof Map)) return null;

        Map message = (Map) messageObj;
        Object contentObj = message.get("content");
        if (!(contentObj instanceof List)) {
            // sometimes APIs return a string, handle that too
            if (contentObj != null) return String.valueOf(contentObj);
            return null;
        }

        List content = (List) contentObj;
        if (content.isEmpty()) return null;

        Object first = content.get(0);
        if (!(first instanceof Map)) return null;

        Map firstBlock = (Map) first;
        Object textObj = firstBlock.get("text");
        if (textObj == null) return null;

        return String.valueOf(textObj);
    }
}
