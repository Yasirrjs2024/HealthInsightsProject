// MessageController.java
package com.yasir.healthbackend.controller;
import com.yasir.healthbackend.model.dto.MessageResponse;
import com.yasir.healthbackend.model.entity.Message;
import com.yasir.healthbackend.model.entity.User;
import com.yasir.healthbackend.service.IMessageService;
import com.yasir.healthbackend.service.IUserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/messages")
public class MessageController {
    private final IMessageService messageService;
    private final IUserService userService;

    public MessageController(IMessageService messageService, IUserService userService) {
        this.messageService = messageService;
        this.userService = userService;
    }

    // Endpoint to send a message
    @PostMapping
    @PreAuthorize("hasAuthority('patient') or hasAuthority('doctor') or hasAuthority('staff')")
    public ResponseEntity<Message> sendMessage(@RequestBody Message message) {
        message.setDateSent(LocalDateTime.now());
        message.setIsRead(false);
        Message savedMessage = messageService.saveMessage(message);
        return ResponseEntity.ok(savedMessage);
    }

    // Endpoint to get all messages
    @PreAuthorize("hasAuthority('patient') or hasAuthority('doctor') or hasAuthority('staff')")
    @GetMapping("/conversation")
    public ResponseEntity<List<MessageResponse>> getConversation(@RequestParam Integer senderId, @RequestParam Integer receiverId) {
        User sender = userService.findById(senderId).orElseThrow(() -> new IllegalArgumentException("Sender not found"));
        User receiver = userService.findById(receiverId).orElseThrow(() -> new IllegalArgumentException("Receiver not found"));
        List<Message> conversation = messageService.findConversation(sender, receiver);
        List<MessageResponse> responses = conversation.stream()
                .map(msg -> new MessageResponse(msg.getSender().getUsername(), msg.getReceiver().getUsername(),
                        msg.getContent(), msg.getDateSent(), msg.getIsRead()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }

    // Endpoint to get all received messages
    @PreAuthorize("hasAuthority('patient') or hasAuthority('doctor') or hasAuthority('staff')")
    @GetMapping("/received")
    public ResponseEntity<List<MessageResponse>> getReceivedMessages(@RequestParam Integer receiverId) {
        User receiver = userService.findById(receiverId)
                .orElseThrow(() -> new IllegalArgumentException("Receiver not found"));
        List<Message> receivedMessages = messageService.findMessagesReceivedByUser(receiver);
        List<MessageResponse> responses = receivedMessages.stream()
                .map(msg -> new MessageResponse(msg.getSender().getUsername(), msg.getReceiver().getUsername(),
                        msg.getContent(), msg.getDateSent(), msg.getIsRead()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }

    // Endpoint to delete all messages
    @PreAuthorize("hasAuthority('patient') or hasAuthority('doctor') or hasAuthority('staff')")
    @DeleteMapping("/delete")
    public ResponseEntity<String> deleteAllMessages(@RequestParam Integer userId) {
        try {
            User user = userService.findById(userId)
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));
            messageService.deleteAllMessagesByUser(user);
            return ResponseEntity.ok("All messages deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error deleting messages: " + e.getMessage());
        }
    }
}
