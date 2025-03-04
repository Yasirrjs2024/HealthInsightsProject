// MessageRepository.java
package com.yasir.healthbackend.model.repository;
import com.yasir.healthbackend.model.entity.Message;
import com.yasir.healthbackend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Integer> {

    @Query("SELECT m FROM Message m WHERE m.sender = :user OR m.receiver = :user")
    List<Message> findMessagesByUser(User user);

    @Query("SELECT m FROM Message m WHERE (m.sender = :user1 AND m.receiver = :user2) OR (m.sender = :user2 AND m.receiver = :user1)")
    List<Message> findConversation(User user1, User user2);

    @Query("SELECT m FROM Message m WHERE m.receiver = :user")
    List<Message> findMessagesByReceiver(User user);

    @Query("SELECT m FROM Message m WHERE (m.sender.role = 'doctor' OR m.sender.role = 'staff') AND m.receiver = :user")
    List<Message> findMessagesFromDoctorsAndStaffForUser(User user);

    @Transactional
    @Modifying
    @Query("DELETE FROM Message m WHERE m.sender = :user OR m.receiver = :user")
    void deleteMessagesByUser(User user);
}
