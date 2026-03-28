package com.example.fullstackarchitecturedemo.message;

import com.example.fullstackarchitecturedemo.message.dto.CreateMessageRequest;
import com.example.fullstackarchitecturedemo.message.dto.MessageResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> getAllMessages() {
        return messageRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public MessageResponse getMessageById(Long id) {
        return toResponse(findMessageById(id));
    }

    public MessageResponse createMessage(CreateMessageRequest request) {
        MessageEntity message = new MessageEntity();
        message.setTitle(request.title().trim());
        message.setBody(request.body().trim());
        message.setCategory(request.category().trim());

        MessageEntity savedMessage = messageRepository.save(message);
        return toResponse(savedMessage);
    }

    private MessageEntity findMessageById(Long id) {
        return messageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Message " + id + " was not found."
                ));
    }

    private MessageResponse toResponse(MessageEntity message) {
        return new MessageResponse(
                message.getId(),
                message.getTitle(),
                message.getBody(),
                message.getCategory(),
                message.getCreatedAt()
        );
    }
}
