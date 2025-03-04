// LogController.java
package com.yasir.healthbackend.controller;
import com.yasir.healthbackend.model.entity.Log;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.service.ILogService;
import com.yasir.healthbackend.service.IUserService;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/logs")
public class LogController {
    private final ILogService logService;
    private final IUserService userService;

    @Autowired
    public LogController(ILogService logService, IUserService userService) {
        this.logService = logService;
        this.userService = userService;
    }
    // Endpoint to get all logs
    @GetMapping
    public ResponseEntity<List<Log>> getLogs() {
        List<Log> logs = logService.findAll();
        return ResponseEntity.ok(logs);
    }
    // Endpoint to get logs by user ID
    @Transactional(readOnly = true)
    @GetMapping("/{userId}")
    @PreAuthorize("hasAuthority('staff')")
    public ResponseEntity<List<Map<String, Object>>> getLogsByUser(@PathVariable Integer userId) {
        List<Log> logs = logService.findByUserId(userId);
        List<Map<String, Object>> logResponses = logs.stream().map(log -> {
            Map<String, Object> logMap = new HashMap<>();
            logMap.put("id", log.getId());
            logMap.put("action", log.getAction());
            logMap.put("actionDetails", log.getActionDetails());
            logMap.put("timestamp", log.getTimestamp());
            logMap.put("madeBy", log.getMadeBy() != null ? log.getMadeBy().getUsername() : "SELF");
            return logMap;
        }).toList();
        return ResponseEntity.ok(logResponses);
    }
    // Endpoint to delete logs by user ID
    @DeleteMapping("/{userId}")
    @PreAuthorize("hasAuthority('staff')")
    public ResponseEntity<String> deleteLogsByUser(@PathVariable Integer userId) {
        User staffUser = userService.getLoggedInUser();
        User targetUser = userService.findById(userId).orElse(null);
        if (targetUser == null) {
            return ResponseEntity.badRequest().body("User not found with ID: " + userId);
        }
        // Log the clearing of logs
        Log log = new Log();
        log.setUser(staffUser);
        log.setMadeBy(staffUser);
        log.setAction("CLEAR_LOGS");
        log.setActionDetails("Cleared logs for user email: " + targetUser.getEmail());
        log.setTimestamp(LocalDateTime.now());
        logService.save(log);
        // Perform the actual deletion of logs
        logService.deleteByUserId(userId);
        return ResponseEntity.ok("Logs cleared successfully for user: " + targetUser.getEmail());
    }
}