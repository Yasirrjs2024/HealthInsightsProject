// UpdateUserProfileDTO.java
package com.yasir.healthbackend.model.dto;
import com.yasir.healthbackend.model.entity.Role;

public class UpdateUserProfileDTO {
    private String email;
    private Role role;

    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public Role getRole() {
        return role;
    }
    public void setRole(Role role) {
        this.role = role;
    }
}
