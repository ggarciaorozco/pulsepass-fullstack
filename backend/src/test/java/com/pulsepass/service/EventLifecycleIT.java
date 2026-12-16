
package com.pulsepass.service;

import com.pulsepass.IntegrationTestBase;
import com.pulsepass.domain.Event;
import com.pulsepass.domain.Venue;
import com.pulsepass.domain.enums.EventCategory;
import com.pulsepass.domain.enums.EventStatus;
import com.pulsepass.dto.EventCreateRequest;
import com.pulsepass.exception.ConflictException;
import com.pulsepass.exception.NotFoundException;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class EventLifecycleIT extends IntegrationTestBase {

    @Autowired
    private EventService eventService;

    private Event crearEvento(
            String codigo,
            LocalDateTime inicio,
            LocalDateTime fin,
            EventStatus estado
    ) {
        Venue venue = saveVenue(
                "VEN-LIFECYCLE",
                "Santa Marta"
        );

        Event evento = saveEvent(
                codigo,
                venue,
                inicio,
                estado
        );

        if (fin != null) {
            evento.setEndDate(fin);
        }

        eventRepository.saveAndFlush(evento);

        // La entidad no tiene un metodo para marcar SOLD_OUT.
        // Preparamos ese estado directamente en la BD de pruebas.
        if (estado == EventStatus.SOLD_OUT) {
            jdbcTemplate.update(
                    "UPDATE events SET status = ? WHERE event_code = ?",
                    "SOLD_OUT",
                    codigo
            );
        }

        entityManager.clear();

        return eventRepository.findByEventCode(codigo)
                .orElseThrow();
    }

    private EventStatus consultarEstado(String codigo) {
        flushAndClear();

        return eventRepository.findByEventCode(codigo)
                .orElseThrow()
                .getStatus();
    }

    // PRUEBA 1
    @Test
    void finalizaManualmenteUnEventoQueYaComenzo() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-MANUAL",
                ahora.minusHours(2),
                ahora.plusHours(1),
                EventStatus.PUBLISHED
        );

        eventService.finish("LC-MANUAL");

        assertEquals(
                EventStatus.FINISHED,
                consultarEstado("LC-MANUAL")
        );
    }

    // PRUEBA 2
    @Test
    void noPermiteFinalizarUnEventoFuturo() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-FUTURO",
                ahora.plusDays(1),
                ahora.plusDays(1).plusHours(3),
                EventStatus.PUBLISHED
        );

        assertThrows(
                ConflictException.class,
                () -> eventService.finish("LC-FUTURO")
        );

        assertEquals(
                EventStatus.PUBLISHED,
                consultarEstado("LC-FUTURO")
        );
    }

    // PRUEBA 3
    @Test
    void permiteFinalizarUnEventoAgotado() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-AGOTADO",
                ahora.minusHours(3),
                ahora.minusHours(1),
                EventStatus.SOLD_OUT
        );

        eventService.finish("LC-AGOTADO");

        assertEquals(
                EventStatus.FINISHED,
                consultarEstado("LC-AGOTADO")
        );
    }

    // PRUEBA 4
    @Test
    void finalizaAutomaticamenteUnEventoVencido() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-AUTOMATICO",
                ahora.minusHours(5),
                ahora.minusHours(2),
                EventStatus.PUBLISHED
        );

        int finalizados = eventService.finishExpiredEvents();

        assertEquals(1, finalizados);

        assertEquals(
                EventStatus.FINISHED,
                consultarEstado("LC-AUTOMATICO")
        );
    }

    // PRUEBA 5
    @Test
    void conservaUnEventoQueTodaviaNoTermina() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-EN-CURSO",
                ahora.minusHours(1),
                ahora.plusHours(2),
                EventStatus.PUBLISHED
        );

        int finalizados = eventService.finishExpiredEvents();

        assertEquals(0, finalizados);

        assertEquals(
                EventStatus.PUBLISHED,
                consultarEstado("LC-EN-CURSO")
        );
    }

    // PRUEBA 6
    @Test
    void conservaAutomaticamenteEventosSinFechaDeCierre() {

        crearEvento(
                "LC-ANTIGUO",
                LocalDateTime.now().minusDays(10),
                null,
                EventStatus.PUBLISHED
        );

        int finalizados = eventService.finishExpiredEvents();

        assertEquals(0, finalizados);

        assertEquals(
                EventStatus.PUBLISHED,
                consultarEstado("LC-ANTIGUO")
        );
    }

    // PRUEBA 7
    @Test
    void noPermiteFinalizarUnBorrador() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-BORRADOR",
                ahora.minusHours(4),
                ahora.minusHours(1),
                EventStatus.DRAFT
        );

        assertThrows(
                ConflictException.class,
                () -> eventService.finish("LC-BORRADOR")
        );

        assertEquals(
                EventStatus.DRAFT,
                consultarEstado("LC-BORRADOR")
        );
    }

    // PRUEBA 8
    @Test
    void noPermiteFinalizarUnEventoCancelado() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-CANCELADO",
                ahora.minusHours(4),
                ahora.minusHours(1),
                EventStatus.CANCELLED
        );

        assertThrows(
                ConflictException.class,
                () -> eventService.finish("LC-CANCELADO")
        );

        assertEquals(
                EventStatus.CANCELLED,
                consultarEstado("LC-CANCELADO")
        );
    }

    // PRUEBA 9
    @Test
    void rechazaFechaDeFinalizacionAnteriorAlInicio() {

        Venue venue = saveVenue(
                "VEN-FECHAS",
                "Santa Marta"
        );

        LocalDateTime inicio =
                LocalDateTime.now().plusDays(5);

        EventCreateRequest request = new EventCreateRequest(
                "LC-FECHA-INVALIDA",
                "Evento de prueba",
                "Validacion de fechas",
                EventCategory.MUSIC,
                inicio,
                inicio.minusHours(1),
                18,
                null,
                venue.getCode()
        );

        assertThrows(
                ConflictException.class,
                () -> eventService.create(request)
        );

        assertTrue(
                eventRepository
                        .findByEventCode("LC-FECHA-INVALIDA")
                        .isEmpty()
        );
    }

    // PRUEBA 10
    @Test
    void finalizacionAutomaticaNoProcesaDosVecesElEvento() {

        LocalDateTime ahora = LocalDateTime.now();

        crearEvento(
                "LC-IDEMPOTENTE",
                ahora.minusHours(5),
                ahora.minusHours(2),
                EventStatus.PUBLISHED
        );

        int primeraEjecucion =
                eventService.finishExpiredEvents();

        int segundaEjecucion =
                eventService.finishExpiredEvents();

        assertEquals(1, primeraEjecucion);
        assertEquals(0, segundaEjecucion);

        assertEquals(
                EventStatus.FINISHED,
                consultarEstado("LC-IDEMPOTENTE")
        );
    }

    // PRUEBA 11
    @Test
    void permiteFinalizarManualmenteUnEventoAntiguo() {

        crearEvento(
                "LC-ANTIGUO-MANUAL",
                LocalDateTime.now().minusDays(10),
                null,
                EventStatus.PUBLISHED
        );

        eventService.finish("LC-ANTIGUO-MANUAL");

        assertEquals(
                EventStatus.FINISHED,
                consultarEstado("LC-ANTIGUO-MANUAL")
        );
    }

    // PRUEBA 12
    @Test
    void rechazaLaFinalizacionDeUnEventoInexistente() {

        assertThrows(
                NotFoundException.class,
                () -> eventService.finish("LC-INEXISTENTE")
        );
    }
}

