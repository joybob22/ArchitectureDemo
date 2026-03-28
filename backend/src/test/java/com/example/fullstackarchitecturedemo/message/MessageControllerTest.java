package com.example.fullstackarchitecturedemo.message;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MessageControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void getMessagesReturnsJsonCollection() throws Exception {
        mockMvc.perform(get("/api/messages"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Separate runtimes communicate over HTTP"))
                .andExpect(jsonPath("$[1].title").value("Frontend state stays in the page"))
                .andExpect(jsonPath("$[2].title").value("Feature-first packages"));
    }

    @Test
    void createMessageReturnsCreatedResponse() throws Exception {
        mockMvc.perform(post("/api/messages")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "Live sanity check",
                                  "body": "Created through the controller test.",
                                  "category": "integration"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.title").value("Live sanity check"))
                .andExpect(jsonPath("$.category").value("integration"));
    }

    @Test
    void createMessageRejectsInvalidPayload() throws Exception {
        mockMvc.perform(post("/api/messages")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "",
                                  "body": "Created through the controller test.",
                                  "category": "integration"
                                }
                                """))
                .andExpect(status().isBadRequest());
    }
}
