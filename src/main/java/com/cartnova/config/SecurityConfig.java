
package com.cartnova.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public UserDetailsService userDetailsService(PasswordEncoder passwordEncoder) {

        UserDetails admin = User.withUsername("admin")
                .password(passwordEncoder.encode("CartNova@123"))
                .roles("ADMIN")
                .build();

        return new InMemoryUserDetailsManager(admin);
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                    "/",
                    "/index.html",
                    "/style.css",
                    "/script.js",
                    "/images/**",
                    "/cart.html",
                    "/checkout.html",
                    "/order-success.html",
                    "/admin-login.html",
                    "/error"
                ).permitAll()

                .requestMatchers("/admin.html", "/orders.html")
                .hasRole("ADMIN")

                .requestMatchers(HttpMethod.POST, "/api/products", "/api/products/**")
                .hasRole("ADMIN")

                .requestMatchers(HttpMethod.PUT, "/api/products/**")
                .hasRole("ADMIN")

                .requestMatchers(HttpMethod.DELETE, "/api/products/**")
                .hasRole("ADMIN")

                .requestMatchers(HttpMethod.GET, "/api/orders", "/api/orders/**")
                .hasRole("ADMIN")

                .anyRequest().permitAll()
            )

            .formLogin(form -> form
                .loginPage("/admin-login.html")
                .loginProcessingUrl("/admin-login")
                .defaultSuccessUrl("/admin.html")
                .failureUrl("/admin-login.html?error=true")
                .permitAll()
            )

            .logout(logout -> logout
                .logoutSuccessUrl("/admin-login.html?logout=true")
                .permitAll()
            );

        return http.build();
    }
}
