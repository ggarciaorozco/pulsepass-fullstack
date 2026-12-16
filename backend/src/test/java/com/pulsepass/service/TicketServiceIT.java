
package com.pulsepass.service;

import com.pulsepass.IntegrationTestBase;
import com.pulsepass.domain.Event;
import com.pulsepass.domain.Ticket;
import com.pulsepass.domain.User;
import com.pulsepass.domain.Venue;
import com.pulsepass.domain.enums.EventStatus;
import com.pulsepass.domain.enums.TicketStatus;
import com.pulsepass.domain.enums.TicketType;
import com.pulsepass.exception.ConflictException;
import com.pulsepass.exception.NotFoundException;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class TicketServiceIT extends IntegrationTestBase {

    @Autowired
    private TicketService ticketService;

    private void prepararTicket(
            TicketStatus estadoTicket,
            EventStatus estadoEvento,
            LocalDateTime inicio,
            LocalDateTime fin
    ) {
        Venue venue = saveVenue(
                "VEN-CHECKIN",
                "Santa Marta"
        );

        Event evento = saveEvent(
                "EVT-CHECKIN",
                venue,
                inicio,
                estadoEvento
        );

        if (fin != null) {
            evento.setEndDate(fin);
        }

        eventRepository.saveAndFlush(evento);

        if (estadoEvento == EventStatus.FINISHED
                || estadoEvento == EventStatus.SOLD_OUT) {

            jdbcTemplate.update(
                    "UPDATE events SET status = ? WHERE event_code = ?",
                    estadoEvento.name(),
                    "EVT-CHECKIN"
            );
        }

        User usuario = saveUser(
                "asistente",
                "asistente@example.com"
        );

        saveTicket(
                "TKT-CHECKIN",
                TicketType.GENERAL,
                estadoTicket,
                "120000",
                usuario,
                evento
        );

        flushAndClear();
    }

    private TicketStatus consultarEstado() {

        flushAndClear();

        return ticketRepository
                .findByTicketCode("TKT-CHECKIN")
                .orElseThrow()
                .getStatus();
    }

    private void prepararEventoActivo(TicketStatus estado) {

        LocalDateTime ahora = LocalDateTime.now();

        prepararTicket(
                estado,
                EventStatus.PUBLISHED,
                ahora.minusHours(1),
                ahora.plusHours(3)
        );
    }

    // PRUEBA 1
    @Test
    void permiteValidarUnaEntradaPagada() {

        prepararEventoActivo(TicketStatus.PAID);

        ticketService.use("TKT-CHECKIN");

        assertEquals(
                TicketStatus.USED,
                consultarEstado()
        );
    }

    // PRUEBA 2
    @Test
    void rechazaUnaEntradaYaUtilizada() {

        prepararEventoActivo(TicketStatus.USED);

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );

        assertEquals(
                TicketStatus.USED,
                consultarEstado()
        );
    }

    // PRUEBA 3
    @Test
    void rechazaUnaEntradaCancelada() {

        prepararEventoActivo(TicketStatus.CANCELLED);

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );

        assertEquals(
                TicketStatus.CANCELLED,
                consultarEstado()
        );
    }

    // PRUEBA 4
    @Test
    void rechazaUnaEntradaReservada() {

        prepararEventoActivo(TicketStatus.RESERVED);

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );

        assertEquals(
                TicketStatus.RESERVED,
                consultarEstado()
        );
    }

    // PRUEBA 5
    @Test
    void rechazaUnaEntradaInexistente() {

        assertThrows(
                NotFoundException.class,
                () -> ticketService.use("TKT-INEXISTENTE")
        );
    }

    // PRUEBA 6
    @Test
    void rechazaIngresosAEventosFinalizados() {

        LocalDateTime ahora = LocalDateTime.now();

        prepararTicket(
                TicketStatus.PAID,
                EventStatus.FINISHED,
                ahora.minusHours(5),
                ahora.minusHours(1)
        );

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );

        assertEquals(
                TicketStatus.PAID,
                consultarEstado()
        );
    }

    // PRUEBA 7
    @Test
    void rechazaIngresosAEventosCancelados() {

        LocalDateTime ahora = LocalDateTime.now();

        prepararTicket(
                TicketStatus.PAID,
                EventStatus.CANCELLED,
                ahora.minusHours(1),
                ahora.plusHours(3)
        );

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );
    }

    // PRUEBA 8
    @Test
    void rechazaIngresosAEventosEnBorrador() {

        LocalDateTime ahora = LocalDateTime.now();

        prepararTicket(
                TicketStatus.PAID,
                EventStatus.DRAFT,
                ahora.minusHours(1),
                ahora.plusHours(3)
        );

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );
    }

    // PRUEBA 9
    @Test
    void permiteIngresosAEventosAgotados() {

        LocalDateTime ahora = LocalDateTime.now();

        prepararTicket(
                TicketStatus.PAID,
                EventStatus.SOLD_OUT,
                ahora.minusHours(1),
                ahora.plusHours(3)
        );

        ticketService.use("TKT-CHECKIN");

        assertEquals(
                TicketStatus.USED,
                consultarEstado()
        );
    }

    // PRUEBA 10
    @Test
    void rechazaIngresosDespuesDeLaFechaDeCierre() {

        LocalDateTime ahora = LocalDateTime.now();

        prepararTicket(
                TicketStatus.PAID,
                EventStatus.PUBLISHED,
                ahora.minusHours(5),
                ahora.minusHours(1)
        );

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );

        assertEquals(
                TicketStatus.PAID,
                consultarEstado()
        );
    }

    // PRUEBA 11
    @Test
    void impideValidarDosVecesLaMismaEntrada() {

        prepararEventoActivo(TicketStatus.PAID);

        ticketService.use("TKT-CHECKIN");

        flushAndClear();

        assertThrows(
                ConflictException.class,
                () -> ticketService.use("TKT-CHECKIN")
        );

        assertEquals(
                TicketStatus.USED,
                consultarEstado()
        );
    }

    // PRUEBA 12
    @Test
    void conservaLaEntradaEnElListadoDespuesDelIngreso() {

        prepararEventoActivo(TicketStatus.PAID);

        assertEquals(
                1,
                ticketService.listPaidByEvent("EVT-CHECKIN").size()
        );

        ticketService.use("TKT-CHECKIN");

        flushAndClear();

        assertEquals(
                1,
                ticketService.listPaidByEvent("EVT-CHECKIN").size()
        );

        assertEquals(
                TicketStatus.USED,
                consultarEstado()
        );
    }
}
