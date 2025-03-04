// MessageResponse.java
package com.yasir.healthbackend.model.dto;
import java.time.LocalDateTime;

public class MessageResponse {
    private String senderUsername;
    private String receiverUsername;
    private String content;
    private LocalDateTime dateSent;
    private Boolean isRead;

    public MessageResponse() {
    }
    public MessageResponse(String senderUsername, String receiverUsername, String content, LocalDateTime dateSent, Boolean isRead) {
        this.senderUsername = senderUsername;
        this.receiverUsername = receiverUsername;
        this.content = content;
        this.dateSent = dateSent;
        this.isRead = isRead;
    }

    public String getSenderUsername() {
        return senderUsername;
    }
    public void setSenderUsername(String senderUsername) {
        this.senderUsername = senderUsername;
    }
    public String getReceiverUsername() {
        return receiverUsername;
    }
    public void setReceiverUsername(String receiverUsername) {
        this.receiverUsername = receiverUsername;
    }
    public String getContent() {
        return content;
    }
    public void setContent(String content) {
        this.content = content;
    }
    public LocalDateTime getDateSent() {
        return dateSent;
    }
    public void setDateSent(LocalDateTime dateSent) {
        this.dateSent = dateSent;
    }
    public Boolean getIsRead() {
        return isRead;
    }
    public void setIsRead(Boolean isRead) {
        this.isRead = isRead;
    }
}
