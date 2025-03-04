// MessageService.java
package com.yasir.healthbackend.service;
import com.yasir.healthbackend.model.entity.Message;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.model.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
public class MessageService implements IMessageService {
    private final MessageRepository messageRepository;
    @Autowired
    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @Override
    public Message saveMessage(Message message) {
        return messageRepository.save(message);
    }
    @Override
    public Optional<Message> getMessageById(Integer id) {
        return messageRepository.findById(id);
    }
    @Override
    public List<Message> getAllMessages() {
        return messageRepository.findAll();
    }
    @Override
    public void deleteMessage(Integer id) {
        messageRepository.deleteById(id);
    }
    @Override
    public List<Message> findMessagesForUser(User user) {
        return messageRepository.findMessagesByUser(user);
    }
    @Override
    public List<Message> findConversation(User currentUser, User otherUser) {
        return messageRepository.findConversation(currentUser, otherUser);
    }
    @Override
    public List<Message> findMessagesReceivedByUser(User user) {
        return messageRepository.findMessagesByReceiver(user);
    }
    @Override
    public List<Message> findMessagesFromDoctorsAndStaffForUser(User user) {
        return messageRepository.findMessagesFromDoctorsAndStaffForUser(user);
    }
    @Transactional
    @Override
    public void deleteAllMessagesByUser(User user) {
        messageRepository.deleteMessagesByUser(user);
    }
}
