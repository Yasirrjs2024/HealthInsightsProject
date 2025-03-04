// HealthMetric.java
package com.yasir.healthbackend.model.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "health_metric")
public class HealthMetric {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore // Prevent circular reference during serialization
    private User user;
    @Column(nullable = false)
    private String metricType; // heart_rate, temperature, systolic_bp, diastolic_bp, blood_sugar
    @Column(nullable = false)
    private Double value;
    @Column(name = "timestamp", nullable = false)
    private LocalDateTime timestamp;
    // Getters and setters
    public Integer getId() {
        return id;
    }
    public void setId(Integer id) {
        this.id = id;
    }
    public User getUser() {
        return user;
    }
    public void setUser(User user) {
        this.user = user;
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
