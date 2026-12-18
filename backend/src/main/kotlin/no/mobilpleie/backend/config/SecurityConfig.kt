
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

    @Bean
    fun passwordEncoder(): PasswordEncoder {
        return BCryptPasswordEncoder()
    }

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
                    // Tillat CORS preflight-forespørsler
                    .requestMatchers(
                        HttpMethod.OPTIONS,
                        "/**"
                    ).permitAll()

                    // Offentlig opprettelse av ordre
                    .requestMatchers(
                        HttpMethod.POST,
                        "/api/orders"
                    ).permitAll()

                    // Offentlig kjøretøyoppslag
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/vehicles/**"
                    ).permitAll()

                    // Offentlig e-postsporing (tracking pixel)
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/emails/tracking/**"
                    ).permitAll()

                    .requestMatchers(
                        HttpMethod.POST,
                        "/api/customer-auth/request"
                    ).permitAll()

                    // Kundeordre – token valideres manuelt i controlleren
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/customer/orders"
                    ).permitAll()

                    // Alle andre ordreoperasjoner krever ADMIN
                    .requestMatchers(
                        "/api/orders",
                        "/api/orders/**"
                    ).hasRole("ADMIN")

                    // Fakturaoperasjoner krever ADMIN
                    .requestMatchers(
                        "/api/invoices",
                        "/api/invoices/**"
                    ).hasRole("ADMIN")

                    // Andre e-postoperasjoner krever ADMIN
                    .requestMatchers(
                        "/api/emails/**"
                    ).hasRole("ADMIN")

                    .requestMatchers("/error").permitAll()
                    // Alle endepunkter som ikke er definert over, avvises
                    .anyRequest().denyAll()
            }
            .httpBasic(Customizer.withDefaults())
            .formLogin {
                it.disable()
            }

        return http.build()
    }
}
