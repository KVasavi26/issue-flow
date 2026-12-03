package com.vasavi.issueflow;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest(properties="spring.datasource.url=jdbc:h2:mem:test") @AutoConfigureMockMvc
class IssueControllerTest {
 @Autowired MockMvc mvc;
 @Test void createAndList() throws Exception {
 mvc.perform(post("/api/issues").contentType("application/json").content("{\"title\":\"Fix API\",\"description\":\"Test\",\"status\":\"TODO\",\"priority\":\"HIGH\"}")).andExpect(status().isCreated()).andExpect(jsonPath("$.title").value("Fix API"));
 mvc.perform(get("/api/issues")).andExpect(status().isOk()).andExpect(jsonPath("$[0].title").value("Fix API"));
 }
 @Test void invalidTitle() throws Exception {mvc.perform(post("/api/issues").contentType("application/json").content("{\"title\":\"\",\"status\":\"TODO\",\"priority\":\"LOW\"}")).andExpect(status().isBadRequest());}
 @Test void missingIssue() throws Exception {mvc.perform(delete("/api/issues/9999")).andExpect(status().isNotFound());}
}
