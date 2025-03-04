// HealthMetricDTO.java
package com.yasir.healthbackend.model.dto;
import java.time.LocalDateTime;

public class HealthMetricDTO {
    private Integer id;
    private String metricType;
    private Double value;
    private LocalDateTime timestamp;

    public HealthMetricDTO() {
    }
    public HealthMetricDTO(Integer id, String metricType, Double value, LocalDateTime timestamp) {
        this.id = id;
        this.metricType = metricType;
        this.value = value;
        this.timestamp = timestamp;
    }

    public Integer getId() {
        return id;
    }
    public void setId(Integer id) {
        this.id = id;
    }
    public String getMetricType() {
        return metricType;
    }
    public void setMetricType(String metricType) {
        this.metricType = metricType;
    }
    public Double getValue() {
        return value;
    }
    public void setValue(Double value) {
        this.value = value;
    }
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
