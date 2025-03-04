// IMessageService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.Message;
import com.yasir.healthbackend.model.entity.User;
import java.util.List;
import java.util.Optional;

public interface IMessageService {
    Message saveMessage(Message message);
    Optional<Message> getMessageById(Integer id);
    List<Message> getAllMessages();
    void deleteMessage(Integer id);
    void deleteAllMessagesByUser(User user);
    List<Message> findMessagesForUser(User user);
    List<Message> findConversation(User currentUser, User otherUser);
    List<Message> findMessagesReceivedByUser(User user);
    List<Message> findMessagesFromDoctorsAndStaffForUser(User user);
}
