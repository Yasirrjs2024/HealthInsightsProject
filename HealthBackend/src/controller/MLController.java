// MLController.java
package com.yasir.healthbackend.controller;
import com.yasir.healthbackend.model.dto.MLHealthMetricsDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/ml")
public class MLController {
    private final RestTemplate restTemplate = new RestTemplate();
    private final String ML_SERVICE_URL = "http://localhost:8081/predict"; // Flask ML service URL

    @PostMapping("/analyze")
    public ResponseEntity<String> analyzeHealthData(@RequestBody MLHealthMetricsDTO metrics) {
        ResponseEntity<String> response = restTemplate.postForEntity(ML_SERVICE_URL, metrics, String.class);
        return ResponseEntity.ok(response.getBody());
    }
}
