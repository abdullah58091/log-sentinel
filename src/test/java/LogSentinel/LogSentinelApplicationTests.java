package LogSentinel;

import LogSentinel.config.GeminiConfig;
import com.google.genai.Client;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@SpringBootTest
class LogSentinelApplicationTests {

    @MockitoBean
    private Client geminiClient;

    @Test
    void contextLoads() {
    }
}