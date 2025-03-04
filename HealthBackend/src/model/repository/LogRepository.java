// LogRepository.java
package com.yasir.healthbackend.model.repository;
import com.yasir.healthbackend.model.entity.Log;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LogRepository extends JpaRepository<Log, Integer> {
    List<Log> findByUserId(Integer userId);
    @Modifying
    @Query("DELETE FROM Log l WHERE l.user.id = :userId")
    void deleteByUserId(@Param("userId") Integer userId);
}
