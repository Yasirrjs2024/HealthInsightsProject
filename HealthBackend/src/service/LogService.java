// LogService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.Log;
import com.yasir.healthbackend.model.repository.LogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class LogService implements ILogService {
    private final LogRepository logRepository;

    @Autowired
    public LogService(LogRepository logRepository) {
        this.logRepository = logRepository;
    }
    @Override
    public Log save(Log log) {
        return logRepository.save(log);
    }
    @Override
    public List<Log> findByUserId(Integer userId) {
        return logRepository.findByUserId(userId);
    }
    @Override
    public List<Log> findAll() { return logRepository.findAll(); }
    @Override
    @Transactional
    public void deleteByUserId(Integer userId) { logRepository.deleteByUserId(userId); }
}
