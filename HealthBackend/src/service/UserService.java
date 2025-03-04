// UserService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.model.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UserService implements IUserService {
    private final UserRepository userRepository;
    private static User currentUser; // Store logged-in user

    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;

    }
    @Override
    public List<User> findAll() {
        return userRepository.findAll();
    }
    @Override
    public User save(User user) {
        return userRepository.save(user);
    }
    @Override
    public Optional<User> findById(Integer id) {
        return userRepository.findById(id);
    }
    @Override
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
    @Override
    public void deleteById(Integer id) {
        userRepository.deleteById(id);
    }
    @Override
    public void setLoggedInUser(User user) {
        currentUser = user;
    }
    @Override
    public User getLoggedInUser() {
        return currentUser;
    }
}
