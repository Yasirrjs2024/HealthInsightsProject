// MLHealthMetricsDTO.java
package com.yasir.healthbackend.model.dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class MLHealthMetricsDTO {
    private double heartRate; // Heart Rate
    private double temperature; // Body Temperature
    private double systolicBP; // Systolic Blood Pressure
    private double diastolicBP; // Diastolic Blood Pressure
    private double bloodSugar; // Blood Sugar Level
}
