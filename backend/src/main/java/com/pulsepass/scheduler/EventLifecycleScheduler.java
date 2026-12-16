
package com.pulsepass.scheduler;

import com.pulsepass.service.EventService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class EventLifecycleScheduler {

    private static final Logger log =
            LoggerFactory.getLogger(EventLifecycleScheduler.class);

    private final EventService eventService;

    public EventLifecycleScheduler(EventService eventService) {
        this.eventService = eventService;
    }

    @Scheduled(fixedDelay = 60000)
    public void finishExpiredEvents() {

        int finished = eventService.finishExpiredEvents();

        if (finished > 0) {
            log.info("Eventos finalizados automaticamente: {}", finished);
        }
    }
}
