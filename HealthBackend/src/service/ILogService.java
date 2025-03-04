// ILogService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.Log;
import java.util.List;

public interface ILogService {
    Log save(Log log);
    List<Log> findByUserId(Integer userId);
    List<Log> findAll();
    void deleteByUserId(Integer userId);
}
