// HealthMetricController.java
package com.yasir.healthbackend.controller;
import com.yasir.healthbackend.model.dto.HealthMetricDTO;
import com.yasir.healthbackend.model.entity.HealthMetric;
import com.yasir.healthbackend.model.entity.Log;
import com.yasir.healthbackend.service.IHealthMetricService;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.service.ILogService;
import com.yasir.healthbackend.service.IUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.ByteArrayOutputStream;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/metrics")
public class HealthMetricController {
    private final IHealthMetricService healthMetricService;
    private final IUserService userService;
    private final ILogService logService;

    @Value("${health.threshold.heartRate.min}")
    private double heartRateMin;
    @Value("${health.threshold.heartRate.max}")
    private double heartRateMax;
    @Value("${health.threshold.temperature.min}")
    private double tempMin;
    @Value("${health.threshold.temperature.max}")
    private double tempMax;
    @Value("${health.threshold.systolicBP.max}")
    private double systolicBPMax;
    @Value("${health.threshold.systolicBP.min}")
    private double systolicBPMin;
    @Value("${health.threshold.diastolicBP.max}")
    private double diastolicBPMax;
    @Value("${health.threshold.diastolicBP.min}")
    private double diastolicBPMin;
    @Value("${health.threshold.bloodSugar.min}")
    private double bloodSugarMin;
    @Value("${health.threshold.bloodSugar.max}")
    private double bloodSugarMax;

    @Autowired
    public HealthMetricController(IHealthMetricService healthMetricService, IUserService userService, ILogService logService) {
        this.healthMetricService = healthMetricService;
        this.userService = userService;
        this.logService = logService;
    }

    // Endpoint to add a new metric
    @PostMapping
    public ResponseEntity<HealthMetricDTO> addMetric(@RequestBody HealthMetricDTO metricDTO, @RequestParam Integer userId) {
        User user = userService.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        // Map DTO to entity
        HealthMetric metric = new HealthMetric();
        metric.setUser(user);
        metric.setMetricType(metricDTO.getMetricType());
        metric.setValue(metricDTO.getValue());
        metric.setTimestamp(LocalDateTime.now());
        healthMetricService.save(metric);
        // Log the metric addition
        Log log = new Log();
        log.setUser(user);
        log.setMadeBy(user); // User logs their own metric
        log.setAction("METRIC_ADDED");
        log.setActionDetails("Added metric: " + metric.getMetricType() + " with value: " + metric.getValue());
        log.setTimestamp(LocalDateTime.now());
        logService.save(log);
        // Map entity back to DTO for the response
        HealthMetricDTO savedMetricDTO = new HealthMetricDTO();
        savedMetricDTO.setId(metric.getId());
        savedMetricDTO.setMetricType(metric.getMetricType());
        savedMetricDTO.setValue(metric.getValue());
        savedMetricDTO.setTimestamp(metric.getTimestamp());
        return ResponseEntity.ok(savedMetricDTO);
    }

    // Endpoint to get metrics by user ID (patient)
    @GetMapping
    public ResponseEntity<List<HealthMetricDTO>> getMetrics(@RequestParam Integer userId) {
        if (userId == null || userId <= 0) {
            return ResponseEntity.badRequest().body(Collections.emptyList());
        }
        // Validate the userId
        if (userService.findById(userId).isEmpty()) {
            return ResponseEntity.badRequest().body(Collections.emptyList());
        }
        // Fetch metrics
        List<HealthMetric> metrics = healthMetricService.findByUserId(userId);
        List<HealthMetricDTO> metricDTOs = metrics.stream()
                .map(metric -> {
                    HealthMetricDTO dto = new HealthMetricDTO();
                    dto.setId(metric.getId());
                    dto.setMetricType(metric.getMetricType());
                    dto.setValue(metric.getValue());
                    dto.setTimestamp(metric.getTimestamp());
                    return dto;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(metricDTOs);
    }

    // Endpoint to update a health metric
    @PutMapping("/{id}")
    public ResponseEntity<HealthMetricDTO> updateMetric(@PathVariable Integer id, @RequestBody HealthMetricDTO metricDTO) {
        return healthMetricService.findById(id).map(metric -> {
            metric.setMetricType(metricDTO.getMetricType());
            metric.setValue(metricDTO.getValue());
            healthMetricService.save(metric);
            HealthMetricDTO updatedMetricDTO = new HealthMetricDTO();
            updatedMetricDTO.setId(metric.getId());
            updatedMetricDTO.setMetricType(metric.getMetricType());
            updatedMetricDTO.setValue(metric.getValue());
            updatedMetricDTO.setTimestamp(metric.getTimestamp());
            return ResponseEntity.ok(updatedMetricDTO);
        }).orElse(ResponseEntity.notFound().build());
    }

    // Endpoint to get metrics of a specific patient by doctor
    @GetMapping("/{patientId}")
    public ResponseEntity<List<HealthMetricDTO>> getMetricsForPatient(@PathVariable Integer patientId) {
        User patient = userService.findById(patientId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));
        List<HealthMetric> metrics = healthMetricService.findByUserId(patientId);
        List<HealthMetricDTO> metricDTOs = metrics.stream()
                .map(metric -> {
                    HealthMetricDTO dto = new HealthMetricDTO();
                    dto.setId(metric.getId());
                    dto.setMetricType(metric.getMetricType());
                    dto.setValue(metric.getValue());
                    dto.setTimestamp(metric.getTimestamp());
                    return dto;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(metricDTOs);
    }

    // Endpoint to export Health Metrics as CSV file
    @GetMapping("/export/csv")
    public ResponseEntity<byte[]> exportMetricsAsCSV(@RequestParam Integer userId) {
        List<HealthMetric> metrics = healthMetricService.findByUserId(userId);
        if (metrics.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body(null);
        }
        try (ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
             OutputStreamWriter writer = new OutputStreamWriter(outputStream, StandardCharsets.UTF_8)) {
            writer.write("Metric Type,Value,Timestamp\n"); // CSV Header
            for (HealthMetric metric : metrics) {
                writer.write(String.format("%s,%s,%s\n", metric.getMetricType(), metric.getValue(), metric.getTimestamp()));
            }
            writer.flush();
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=health_metrics.csv")
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(outputStream.toByteArray());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // Endpoint to get health insights for a user
    @GetMapping("/insights")
    public ResponseEntity<String> getHealthInsights(@RequestParam Integer userId) {
        User user = userService.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        List<HealthMetric> metrics = healthMetricService.findByUserId(userId);
        if (metrics.isEmpty()) {
            return ResponseEntity.ok("No health metrics available to provide insights.");
        }
        StringBuilder insights = new StringBuilder();
        for (HealthMetric metric : metrics) {
            switch (metric.getMetricType().toLowerCase()) {
                case "heart rate":
                    if (metric.getValue() < heartRateMin) {
                        insights.append("Your heart rate is below normal. Consider consulting a doctor.\n");
                    } else if (metric.getValue() > heartRateMax) {
                        insights.append("Your heart rate is high. Monitor for symptoms like dizziness.\n");
                    } else {
                        insights.append("Heart rate is normal.\n");
                    }
                    break;
                case "temperature":
                    if (metric.getValue() < tempMin) {
                        insights.append("Your body temperature is lower than normal. Stay warm and hydrated.\n");
                    } else if (metric.getValue() > tempMax) {
                        insights.append("High body temperature detected. You may have a fever. Stay hydrated.\n");
                    } else {
                        insights.append("Body temperature is normal.\n");
                    }
                    break;
                case "systolic bp":
                    if (metric.getValue() > systolicBPMax) {
                        insights.append("High blood systolic pressure detected. Reduce salt intake and consult a doctor.\n");
                    } else if (metric.getValue() < systolicBPMin) {
                        insights.append("Low blood systolic pressure detected. Increase salt intake and consult a doctor if symptoms persist.\n");
                    } else {
                        insights.append("Blood systolic pressure is normal.\n");
                    }
                    break;
                case "diastolic bp":
                    if (metric.getValue() > diastolicBPMax) {
                        insights.append("High blood diastolic pressure detected. Reduce salt intake and consult a doctor.\n");
                    } else if (metric.getValue() < diastolicBPMin) {
                        insights.append("Low blood diastolic pressure detected. Increase salt intake and consult a doctor if symptoms persist.\n");
                    } else {
                        insights.append("Blood diastolic pressure is normal.\n");
                    }
                    break;
                case "blood sugar":
                    if (metric.getValue() < bloodSugarMin) {
                        insights.append("Your blood sugar is below normal. Consider consulting a doctor.\n");
                    } else if (metric.getValue() > bloodSugarMax) {
                        insights.append("Your blood sugar is high. Monitor for symptoms like dizziness.\n");
                    } else {
                        insights.append("Blood sugar is normal.\n");
                    }
                    break;
                default:
                    insights.append("No specific insights for metric: ").append(metric.getMetricType()).append("\n");
                    break;
            }
        }
        if (insights.isEmpty()) {
            insights.append("No health insights available.");
        }
        return ResponseEntity.ok(insights.toString());
    }

    // Endpoint to delete all metrics of a user
    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteAllMetrics(@RequestParam Integer userId) {
        try {
            User user = userService.findById(userId)
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));
            healthMetricService.deleteAllMetricsByUser(user);
            return ResponseEntity.ok("All metrics deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error deleting metrics: " + e.getMessage());
        }
    }
}
