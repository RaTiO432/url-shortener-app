package com.url.shortener.controller;

import com.url.shortener.service.ClickTrackingService;
import com.url.shortener.service.UrlMappingService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
public class RedirectController {

    private UrlMappingService urlMappingService;
    private ClickTrackingService clickTrackingService;

    @GetMapping("/{shortUrl}")
    public ResponseEntity<Void> redirect(@PathVariable String shortUrl){
        String originalUrl = urlMappingService.resolveOriginalUrl(shortUrl);
        if (originalUrl == null) {
            return ResponseEntity.notFound().build();
        }
        clickTrackingService.recordClickAsync(shortUrl);
        return ResponseEntity.status(302).header(HttpHeaders.LOCATION, originalUrl).build();
    }
}
