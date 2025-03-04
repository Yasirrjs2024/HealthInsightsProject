// UserController.java
package com.yasir.healthbackend.controller;
import com.yasir.healthbackend.model.dto.UpdateUserProfileDTO;
import com.yasir.healthbackend.model.dto.UserDTO;
import com.yasir.healthbackend.model.dto.UserProfileDTO;
import com.yasir.healthbackend.model.entity.Log;
import com.yasir.healthbackend.model.entity.Role;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.service.ILogService;
import com.yasir.healthbackend.service.IUserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final IUserService userService;
    private final ILogService logService;
    public UserController(IUserService userService, ILogService logService) {
        this.userService = userService;
        this.logService = logService;
    }
    // Endpoint to get all users
    @GetMapping("/all")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> userDTOs = userService.findAll().stream().map(user -> {
            UserDTO dto = new UserDTO();
            dto.setId(user.getId());
            dto.setUsername(user.getUsername());
            dto.setEmail(user.getEmail());
            dto.setRole(user.getRole().name());
            return dto;
        }).toList();
        return ResponseEntity.ok(userDTOs);
    }

    // Endpoint to fetch patients only
    @GetMapping("/patients")
    public ResponseEntity<List<UserDTO>> getAllPatients() {
        List<UserDTO> patientDTOs = userService.findAll().stream()
                .filter(user -> user.getRole().equals(Role.patient))
                .map(user -> {
                    UserDTO dto = new UserDTO();
                    dto.setId(user.getId());
                    dto.setUsername(user.getUsername());
                    dto.setEmail(user.getEmail());
                    dto.setRole(user.getRole().name());
                    return dto;
                }).toList();
        return ResponseEntity.ok(patientDTOs);
    }

    // Endpoint to change user role by staff only
    @PreAuthorize("hasAuthority('staff')")
    @PutMapping("/{id}/role")
    public ResponseEntity<?> updateUserRole(@PathVariable int id, @RequestBody Map<String, String> roleData) {
        // Ensure the logged-in user is retrieved
        User staffUser = userService.getLoggedInUser();
        if (staffUser == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Staff user not logged in.");
        }
        return userService.findById(id).map(user -> {
            String oldRole = user.getRole().name();
            switch (roleData.get("role").toLowerCase()) {
                case "patient":
                    user.setRole(Role.patient);
                    break;
                case "doctor":
                    user.setRole(Role.doctor);
                    break;
                case "staff":
                    user.setRole(Role.staff);
                    break;
                default:
                    return ResponseEntity.badRequest().body("Invalid role: " + roleData.get("role"));
            }
            User savedUser = userService.save(user);
            // Log the role change in user log
            Log log = new Log();
            log.setUser(savedUser);
            log.setMadeBy(staffUser);
            log.setAction("CHANGE_ROLE");
            log.setActionDetails("User role changed from " + oldRole + " to " + savedUser.getRole().name());
            log.setTimestamp(LocalDateTime.now());
            logService.save(log);
            // Log the role change in staffUser log
            Log staffLog = new Log();
            staffLog.setUser(staffUser);
            staffLog.setMadeBy(staffUser);
            staffLog.setAction("CHANGE_ROLE");
            staffLog.setActionDetails("User role changed from " + oldRole + " to " + savedUser.getRole().name() + " for user: " + savedUser.getEmail());
            staffLog.setTimestamp(LocalDateTime.now());
            logService.save(staffLog);

            return ResponseEntity.ok(savedUser);
        }).orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found."));
    }


    // Endpoint to get user profile
    @GetMapping("/profile")
    public ResponseEntity<UserProfileDTO> getProfile(@RequestParam String username) {
        return userService.findByUsername(username)
                .map(user -> {
                    UserProfileDTO userProfileDTO = new UserProfileDTO();
                    userProfileDTO.setUsername(user.getUsername());
                    userProfileDTO.setEmail(user.getEmail());
                    userProfileDTO.setRole(user.getRole().name());
                    return ResponseEntity.ok(userProfileDTO);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Endpoint to update user profile
    @PutMapping("/profile")
    public ResponseEntity<UserProfileDTO> updateProfile(@RequestBody UpdateUserProfileDTO updateUserProfileDTO, @RequestParam String username) {
        return userService.findByUsername(username).map(user -> {
            // Update only email and role
            user.setEmail(updateUserProfileDTO.getEmail());
            user.setRole(updateUserProfileDTO.getRole());
            userService.save(user);
            // Return the updated profile as a UserProfileDTO
            UserProfileDTO updatedProfile = new UserProfileDTO();
            updatedProfile.setUsername(user.getUsername());
            updatedProfile.setEmail(user.getEmail());
            updatedProfile.setRole(user.getRole().name());
            return ResponseEntity.ok(updatedProfile);
        }).orElse(ResponseEntity.notFound().build());
    }

    // Endpoint to get all users or filter by role
    @GetMapping
    @PreAuthorize("hasAuthority('staff')")
    public ResponseEntity<List<UserDTO>> getUsers(@RequestParam(required = false) String role) {
        List<User> users = userService.findAll();
        if (role != null) {
            Role selectedRole;
            try {
                selectedRole = Role.valueOf(role.toLowerCase());
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().build();
            }
            users = users.stream().filter(user -> user.getRole().equals(selectedRole)).collect(Collectors.toList());
        }
        List<UserDTO> userDTOs = users.stream().map(user -> new UserDTO(user.getId(), user.getUsername(), user.getEmail(), user.getRole().name())).toList();
        return ResponseEntity.ok(userDTOs);
    }

    // Endpoint to add a new user
    @PreAuthorize("hasAuthority('staff')")
    @PostMapping
    public ResponseEntity<UserDTO> addUser(@RequestBody Map<String, String> userData) {
        User staffUser = userService.getLoggedInUser(); // Retrieve logged-in staff user
        User newUser = new User();
        newUser.setUsername(userData.get("username"));
        newUser.setEmail(userData.get("email"));
        newUser.setPassword(userData.get("password"));
        newUser.setRole(Role.valueOf(userData.get("role").toLowerCase()));
        User savedUser = userService.save(newUser);
        // Log the user creation in user log
        Log log = new Log();
        log.setUser(savedUser);
        log.setMadeBy(staffUser); // Staff made this change
        log.setAction("ADD_USER");
        log.setActionDetails("Added user: " + savedUser.getEmail() + " with role " + savedUser.getRole().name());
        log.setTimestamp(LocalDateTime.now());
        logService.save(log);
        // Log the user creation in staffUser log
        Log staffLog = new Log();
        staffLog.setUser(staffUser);
        staffLog.setMadeBy(staffUser); // Staff made this change
        staffLog.setAction("ADD_USER");
        staffLog.setActionDetails("Added user: " + savedUser.getEmail() + " with role " + savedUser.getRole().name());
        staffLog.setTimestamp(LocalDateTime.now());
        logService.save(staffLog);
        return ResponseEntity.ok(new UserDTO(savedUser.getId(), savedUser.getUsername(), savedUser.getEmail(), savedUser.getRole().name()));
    }

    // Endpoint to delete a user
    @PreAuthorize("hasAuthority('staff')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer id) {
        Optional<User> userOptional = userService.findById(id);
        if (userOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        User user = userOptional.get();
        User staffUser = userService.getLoggedInUser(); // Retrieve logged-in staff user
        // Log the user deletion in staffUser log
        Log log = new Log();
        log.setUser(staffUser);
        log.setMadeBy(staffUser); // Staff made this change
        log.setAction("DELETE_USER");
        log.setActionDetails("Deleted user: " + user.getEmail() + " with role " + user.getRole().name());
        log.setTimestamp(LocalDateTime.now());
        logService.save(log);
        userService.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
