package com.url.shortener.service;

import com.url.shortener.dtos.ClickEventDTO;
import com.url.shortener.dtos.UrlMappingDTO;
import com.url.shortener.models.ClickEvent;
import com.url.shortener.models.UrlMapping;
import com.url.shortener.models.User;
import com.url.shortener.repository.ClickEventRepository;
import com.url.shortener.repository.UrlMappingRepository;
import com.url.shortener.utils.Base62Encoder;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
@AllArgsConstructor
public class UrlMappingService {

    private static final String CACHE_PREFIX = "shortUrls:";
    private static final Duration CACHE_TTL = Duration.ofMinutes(30);

    private UrlMappingRepository urlMappingRepository;
    private ClickEventRepository clickEventRepository;
    private StringRedisTemplate redisTemplate;

    @Transactional
    public UrlMappingDTO createShortUrl(String originalUrl, User user) {
        UrlMapping urlMapping = new UrlMapping();
        urlMapping.setOriginalUrl(originalUrl);
        urlMapping.setUser(user);
        urlMapping.setCreatedDate(LocalDateTime.now());

        UrlMapping savedUrlMapping = urlMappingRepository.save(urlMapping);
        savedUrlMapping.setShortUrl(generateUniqueBase62Code(savedUrlMapping.getId()));
        savedUrlMapping = urlMappingRepository.save(savedUrlMapping);

        return convertToDto(savedUrlMapping);
    }

    private String generateUniqueBase62Code(Long id) {
        long candidateId = id;
        String shortCode = Base62Encoder.encodeId(candidateId);
        while (urlMappingRepository.existsByShortUrl(shortCode)) {
            candidateId += 1_000_000L;
            shortCode = Base62Encoder.encodeId(candidateId);
        }
        return shortCode;
    }

    private UrlMappingDTO convertToDto(UrlMapping urlMapping){
        UrlMappingDTO urlMappingDTO = new UrlMappingDTO();
        urlMappingDTO.setId(urlMapping.getId());
        urlMappingDTO.setOriginalUrl(urlMapping.getOriginalUrl());
        urlMappingDTO.setShortUrl(urlMapping.getShortUrl());
        urlMappingDTO.setClickCount(urlMapping.getClickCount());
        urlMappingDTO.setCreatedDate(urlMapping.getCreatedDate());
        urlMappingDTO.setUsername(urlMapping.getUser().getUsername());
        return urlMappingDTO;
    }

    public List<UrlMappingDTO> getUrlsByUser(User user) {
        return urlMappingRepository.findByUser(user).stream()
                .map(this::convertToDto)
                .toList();
    }

    public List<ClickEventDTO> getClickEventsByDate(String shortUrl, User user, LocalDateTime start, LocalDateTime end) {
        UrlMapping urlMapping = urlMappingRepository.findByShortUrl(shortUrl);
        if (urlMapping == null) {
            throw new EntityNotFoundException("URL not found with shortUrl: " + shortUrl);
        }
        if (!urlMapping.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("You do not have permission to view analytics for this URL");
        }

        return clickEventRepository.findByUrlMappingAndClickDateBetween(urlMapping, start, end).stream()
                .collect(Collectors.groupingBy(click -> click.getClickDate().toLocalDate(), Collectors.counting()))
                .entrySet().stream()
                .map(entry -> {
                    ClickEventDTO clickEventDTO = new ClickEventDTO();
                    clickEventDTO.setClickDate(entry.getKey());
                    clickEventDTO.setCount(entry.getValue());
                    return clickEventDTO;
                })
                .collect(Collectors.toList());
    }

    public Map<LocalDate, Long> getTotalClicksByUserAndDate(User user, LocalDate start, LocalDate end) {
        List<UrlMapping> urlMappings = urlMappingRepository.findByUser(user);
        if (urlMappings.isEmpty()) {
            return Collections.emptyMap();
        }
        List<ClickEvent> clickEvents = clickEventRepository.findByUrlMappingInAndClickDateBetween(urlMappings, start.atStartOfDay(), end.plusDays(1).atStartOfDay());
        return clickEvents.stream()
                .collect(Collectors.groupingBy(click -> click.getClickDate().toLocalDate(), Collectors.counting()));
    }

    public String resolveOriginalUrl(String shortUrl) {
        String cacheKey = CACHE_PREFIX + shortUrl;

        try {
            String cachedUrl = redisTemplate.opsForValue().get(cacheKey);
            if (cachedUrl != null) {
                log.info("Cache HIT for shortUrl={}", shortUrl);
                return cachedUrl;
            }
        } catch (RuntimeException e) {
            log.warn("Redis GET failed for key={}, falling back to DB: {}", cacheKey, e.getMessage());
        }

        log.info("Cache MISS for shortUrl={}, fetching from DB", shortUrl);
        UrlMapping urlMapping = urlMappingRepository.findByShortUrl(shortUrl);
        if (urlMapping == null) {
            return null;
        }

        try {
            redisTemplate.opsForValue().set(cacheKey, urlMapping.getOriginalUrl(), CACHE_TTL);
        } catch (RuntimeException e) {
            log.warn("Redis SET failed for key={}: {}", cacheKey, e.getMessage());
        }

        return urlMapping.getOriginalUrl();
    }

    @Transactional
    public void deleteUrl(Long id, User user) {
        UrlMapping urlMapping = urlMappingRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("URL not found with id: " + id));

        if (!urlMapping.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("You do not have permission to delete this URL");
        }

        urlMappingRepository.delete(urlMapping);

        try {
            redisTemplate.delete(CACHE_PREFIX + urlMapping.getShortUrl());
        } catch (RuntimeException e) {
            log.warn("Redis DELETE failed for key={}: {}", urlMapping.getShortUrl(), e.getMessage());
        }
    }
}
