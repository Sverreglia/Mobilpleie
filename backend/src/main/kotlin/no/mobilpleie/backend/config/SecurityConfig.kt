
package no.mobilpleie.backend.config

import org.springframework.context.annotation.Configuration
import org.springframework.context.annotation.Bean
import org.springframework.http.HttpMethod
import org.springframework.security.config.Customizer
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.core.userdetails.User
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.security.provisioning.InMemoryUserDetailsManager
import org.springframework.security.web.SecurityFilterChain
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import org.springframework.web.cors.CorsConfigurationSource

@Configuration
@EnableMethodSecurity
class SecurityConfig {

    // Krypterer passord
    @Bean
    fun passwordEncoder(): PasswordEncoder {
        return BCryptPasswordEncoder()
    }

    // Oppretter admin-bruker
    @Bean
    fun userDetailsService(
        passwordEncoder: PasswordEncoder
    ): InMemoryUserDetailsManager {

        val admin = User.builder()
            .username(
                System.getenv("ADMIN_USERNAME")
                    ?: error("ADMIN_USERNAME mangler")
            )
            .password(
                passwordEncoder.encode(
                    System.getenv("ADMIN_PASSWORD")
                        ?: error("ADMIN_PASSWORD mangler")
                )
            )
            .roles("ADMIN")
            .build()

        return InMemoryUserDetailsManager(admin)
    }

    // CORS-konfigurasjon
    @Bean
    fun corsConfigurationSource(): CorsConfigurationSource {

        val configuration = CorsConfiguration()

        configuration.allowedOrigins = listOf(
            "http://localhost:5173",
            "http://192.168.56.1:5173",
            "https://mobilpleie.no",
            "https://www.mobilpleie.no"
        )

        configuration.allowedMethods = listOf(
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        )

        configuration.allowedHeaders = listOf(
            "Authorization",
            "Content-Type"
        )

        configuration.allowCredentials = false
        configuration.maxAge = 3600

        val source = UrlBasedCorsConfigurationSource()

        source.registerCorsConfiguration(
            "/**",
            configuration
        )

        return source
    }

    // Spring Security
    @Bean
    fun securityFilterChain(
        http: HttpSecurity
    ): SecurityFilterChain {

        http
            .cors {
                it.configurationSource(corsConfigurationSource())
            }
            .csrf { it.disable() }
            .authorizeHttpRequests {
                it
                    // Tillat CORS preflight
                    .requestMatchers(
                        HttpMethod.OPTIONS,
                        "/**"
                    ).permitAll()

                    // Beskytt ordre-endepunkt
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/orders"
                    ).hasRole("ADMIN")

                    // Øvrige endepunkter
                    .anyRequest().permitAll()
            }
            .httpBasic(Customizer.withDefaults())
            .formLogin { it.disable() }

        return http.build()
    }
}
