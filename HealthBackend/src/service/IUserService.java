// IUserService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.User;
import java.util.List;
import java.util.Optional;

public interface IUserService {
    User save(User user);
    Optional<User> findById(Integer id);
    Optional<User> findByUsername(String username);
    List<User> findAll();
    void deleteById(Integer id);
    void setLoggedInUser(User user);
    User getLoggedInUser();
}
