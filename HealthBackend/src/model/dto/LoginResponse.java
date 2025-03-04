// LoginResponse.java
package com.yasir.healthbackend.model.dto;
import com.yasir.healthbackend.model.entity.Role;

public class LoginResponse {
    private String username;
    private Role role;
    private Integer id;

    public String getUsername() {
        return username;
    }
    public void setUsername(String username) {
        this.username = username;
    }
    public Role getRole() {
        return role;
    }
    public void setRole(Role role) {
        this.role = role;
    }
    public Integer getId() {
        return id;
    }
    public void setId(Integer id) {
        this.id = id;
    }
}
