// UserNotFoundException.java
package com.yasir.healthbackend.exception;
public class UserNotFoundException extends RuntimeException{
    public UserNotFoundException(String message) {
        super(message);
    }
}
