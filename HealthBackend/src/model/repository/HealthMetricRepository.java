// HealthMetricRepository.java
package com.yasir.healthbackend.model.repository;
import com.yasir.healthbackend.model.entity.HealthMetric;
import com.yasir.healthbackend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface HealthMetricRepository extends JpaRepository<HealthMetric, Integer> {
    @Transactional
    @Modifying
    @Query("DELETE FROM HealthMetric h WHERE h.user = :user")
    void deleteAllMetricsByUser(User user);

    List<HealthMetric> findByUserId(Integer userId);
}
