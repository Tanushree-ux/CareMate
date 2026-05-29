package com.tanu.caremate.config;

import io.github.cdimascio.dotenv.Dotenv;
import jakarta.annotation.PostConstruct;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;

import java.util.Properties;

@Configuration
public class DotenvConfig {

    @Bean
    public static PropertySourcesPlaceholderConfigurer dotenvProperties() {
        Dotenv dotenv = Dotenv.configure().ignoreIfMissing().load();

        Properties props = new Properties();
        dotenv.entries().forEach(e -> props.put(e.getKey(), e.getValue()));

        PropertySourcesPlaceholderConfigurer config = new PropertySourcesPlaceholderConfigurer();
        config.setProperties(props);

        return config;
    }
}