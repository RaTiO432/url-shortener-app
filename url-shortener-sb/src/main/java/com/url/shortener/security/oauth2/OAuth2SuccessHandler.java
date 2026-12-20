package com.url.shortener.security.oauth2;

import com.url.shortener.models.User;
import com.url.shortener.repository.UserRepository;
import com.url.shortener.security.jwt.JwtUtils;
import com.url.shortener.service.UserDetailsImpl;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.UUID;

/**
 * Bridges Google OAuth2 login to the app's existing stateless JWT flow:
 * finds/creates the local User, mints a JWT, and redirects back to the frontend.
 */
@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtUtils jwtUtils;

    @Value("${frontend.url}")
    private String frontendUrl;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");
        Boolean emailVerified = oAuth2User.getAttribute("email_verified");

        if (email == null || email.isBlank() || Boolean.FALSE.equals(emailVerified)) {
            redirectTo(request, response, "/login?error=oauth2_email_unverified");
            return;
        }

        String normalizedEmail = email.trim().toLowerCase();
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseGet(() -> createGoogleUser(normalizedEmail, oAuth2User.getAttribute("name")));

        UserDetailsImpl userDetails = UserDetailsImpl.build(user);
        String jwt = jwtUtils.generateToken(userDetails);

        redirectTo(request, response, "/oauth2/redirect?token=" + jwt);
    }

    private void redirectTo(HttpServletRequest request,
                            HttpServletResponse response,
                            String pathAndQuery) throws IOException {
        clearAuthenticationAttributes(request);
        getRedirectStrategy().sendRedirect(request, response, frontendUrl + pathAndQuery);
    }

    private User createGoogleUser(String email, String name) {
        User newUser = new User();
        newUser.setEmail(email);
        newUser.setUsername(generateUniqueUsername(email, name));
        newUser.setRole("ROLE_USER");
        newUser.setAuthProvider("GOOGLE");
        return userRepository.save(newUser);
    }

    private String generateUniqueUsername(String email, String name) {
        String rawBase = (name != null && !name.isBlank()) ? name : email.substring(0, email.indexOf('@'));
        String sanitized = rawBase.toLowerCase().replaceAll("[^a-z0-9_]", "");
        if (sanitized.isBlank()) {
            sanitized = "user";
        }
        if (sanitized.length() > 30) {
            sanitized = sanitized.substring(0, 30);
        }

        String candidate = sanitized;
        while (userRepository.existsByUsername(candidate)) {
            String suffix = UUID.randomUUID().toString().substring(0, 4);
            candidate = sanitized + "_" + suffix;
        }
        return candidate;
    }
}
