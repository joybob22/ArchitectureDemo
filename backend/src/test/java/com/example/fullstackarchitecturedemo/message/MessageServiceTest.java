package com.example.fullstackarchitecturedemo.message;

import com.example.fullstackarchitecturedemo.message.dto.CreateMessageRequest;
import com.example.fullstackarchitecturedemo.message.dto.MessageResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@Transactional
class MessageServiceTest {

    @Autowired
    private MessageService messageService;

    @Autowired
    private MessageRepository messageRepository;

    @Test
    void getAllMessagesReturnsSeededMessagesInDescendingOrder() {
        List<MessageResponse> messages = messageService.getAllMessages();

        assertThat(messages).hasSize(3);
        assertThat(messages)
                .extracting(MessageResponse::title)
                .containsExactly(
                        "Separate runtimes communicate over HTTP",
                        "Frontend state stays in the page",
                        "Feature-first packages"
                );
    }

    @Test
    void createMessagePersistsTrimmedInput() {
        MessageResponse response = messageService.createMessage(
                new CreateMessageRequest(
                        "  Feature-first packages  ",
                        "  Trimmed body  ",
                        "  integration  "
                )
        );

        MessageEntity savedMessage = messageRepository.findById(response.id()).orElseThrow();

        assertThat(response.title()).isEqualTo("Feature-first packages");
        assertThat(response.body()).isEqualTo("Trimmed body");
        assertThat(response.category()).isEqualTo("integration");
        assertThat(savedMessage.getTitle()).isEqualTo("Feature-first packages");
        assertThat(savedMessage.getBody()).isEqualTo("Trimmed body");
        assertThat(savedMessage.getCategory()).isEqualTo("integration");
    }

    @Test
    void getMessageByIdThrowsNotFoundWhenMissing() {
        assertThatThrownBy(() -> messageService.getMessageById(99L))
                .isInstanceOf(ResponseStatusException.class)
                .satisfies((exception) -> {
                    ResponseStatusException responseStatusException = (ResponseStatusException) exception;
                    assertThat(responseStatusException.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
                    assertThat(responseStatusException.getReason()).isEqualTo("Message 99 was not found.");
                });
    }
}
