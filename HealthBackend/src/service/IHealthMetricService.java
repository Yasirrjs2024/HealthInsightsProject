// IHealthMetricService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.HealthMetric;
import com.yasir.healthbackend.model.entity.User;

import java.util.List;
import java.util.Optional;

public interface IHealthMetricService {
    HealthMetric save(HealthMetric healthMetric);
    List<HealthMetric> findByUserId(Integer userId);
    Optional<HealthMetric> findById(Integer id);
    void deleteAllMetricsByUser(User user);
}
