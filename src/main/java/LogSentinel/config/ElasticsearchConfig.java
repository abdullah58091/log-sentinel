 package LogSentinel.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.elasticsearch.client.ClientConfiguration;
import org.springframework.data.elasticsearch.client.elc.ElasticsearchConfiguration;
import org.springframework.data.elasticsearch.support.HttpHeaders;

import java.net.URI;

@Configuration
public class ElasticsearchConfig extends ElasticsearchConfiguration {

    @Value("${SPRING_ELASTICSEARCH_URIS}")
    private String elasticsearchUrl;

    @Value("${SPRING_ELASTICSEARCH_API_KEY:}")
    private String apiKey;

    @Override
    public ClientConfiguration clientConfiguration() {

        URI uri = URI.create(elasticsearchUrl);

        int port = uri.getPort() == -1
                ? ("https".equalsIgnoreCase(uri.getScheme()) ? 443 : 80)
                : uri.getPort();

        String host = uri.getHost() + ":" + port;

        String pathPrefix = uri.getPath()
                .replaceAll("^/|/$", "");

        ClientConfiguration.MaybeSecureClientConfigurationBuilder builder =
                ClientConfiguration.builder()
                        .connectedTo(host);

        ClientConfiguration.TerminalClientConfigurationBuilder secureBuilder =
                "https".equalsIgnoreCase(uri.getScheme())
                        ? builder.usingSsl()
                        : builder;

        if (!pathPrefix.isBlank()) {
            secureBuilder.withPathPrefix(pathPrefix);
        }

        if (apiKey != null && !apiKey.isBlank()) {
            HttpHeaders headers = new HttpHeaders();
            headers.add("Authorization", "ApiKey " + apiKey);
            secureBuilder.withDefaultHeaders(headers);
        }

        return secureBuilder.build();
    }
}
