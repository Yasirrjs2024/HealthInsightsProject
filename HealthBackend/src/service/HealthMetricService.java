// HealthMetricService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.HealthMetric;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.model.repository.HealthMetricRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class HealthMetricService implements IHealthMetricService {
    private final HealthMetricRepository healthMetricRepository;

    @Autowired
    public HealthMetricService(HealthMetricRepository healthMetricRepository) {
        this.healthMetricRepository = healthMetricRepository;
    }
    @Override
    public HealthMetric save(HealthMetric healthMetric) {
        return healthMetricRepository.save(healthMetric);
    }
    @Override
    public List<HealthMetric> findByUserId(Integer userId) {
        return healthMetricRepository.findByUserId(userId);
    }
    @Override
    public Optional<HealthMetric> findById(Integer id) {
        return healthMetricRepository.findById(id);
    }
    @Transactional
    @Override
    public void deleteAllMetricsByUser(User user) {
        healthMetricRepository.deleteAllMetricsByUser(user);
    }
}
