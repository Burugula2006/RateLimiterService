package com.notes.token.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ClientNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String,String> handleClientNotFound(
            ClientNotFoundException ex){

        Map<String,String> map = new HashMap<>();

        map.put(
                "error",
                ex.getMessage()
        );

        return map;
    }

}