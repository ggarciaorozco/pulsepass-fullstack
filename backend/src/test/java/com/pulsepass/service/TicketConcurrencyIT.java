package com.pulsepass.service;

import com.pulsepass.IntegrationTestBase;
import com.pulsepass.domain.Event;
import com.pulsepass.domain.User;
import com.pulsepass.domain.Venue;
import com.pulsepass.domain.enums.EventStatus;
import com.pulsepass.domain.enums.TicketStatus;
import com.pulsepass.domain.enums.TicketType;
import com.pulsepass.exception.ConflictException;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.*;

import static org.junit.jupiter.api.Assertions.*;

class TicketConcurrencyIT extends IntegrationTestBase {

    @Autowired
    private TicketService ticketService;

    @Autowired
    private PlatformTransactionManager transactionManager;

    @Test
    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    void soloUnEmpleadoPuedeValidarLaMismaEntrada()
            throws Exception {

        TransactionTemplate tx =
                new TransactionTemplate(transactionManager);

        String sufijo = UUID.randomUUID()
                .toString().substring(0, 8);

        String codigoVenue = "VEN-" + sufijo;
        String codigoEvento = "EVT-" + sufijo;
        String codigoTicket = "TKT-" + sufijo;
        String username = "user-" + sufijo;

        ExecutorService executor =
                Executors.newFixedThreadPool(2);

        try {

            // Confirmar los datos antes de iniciar los hilos.
            tx.executeWithoutResult(status -> {

                LocalDateTime ahora = LocalDateTime.now();

                Venue venue = saveVenue(
                        codigoVenue,
                        "Santa Marta"
                );

                Event evento = saveEvent(
                        codigoEvento,
                        venue,
                        ahora.minusHours(1),
                        EventStatus.PUBLISHED
                );

                evento.setEndDate(ahora.plusHours(3));

                eventRepository.saveAndFlush(evento);

                User usuario = saveUser(
                        username,
                        username + "@example.com"
                );

                saveTicket(
                        codigoTicket,
                        TicketType.GENERAL,
                        TicketStatus.PAID,
                        "120000",
                        usuario,
                        evento
                );
            });

            CountDownLatch preparados =
                    new CountDownLatch(2);

            CountDownLatch inicio =
                    new CountDownLatch(1);

            Callable<String> validar = () -> {

                preparados.countDown();

                if (!inicio.await(10, TimeUnit.SECONDS)) {
                    throw new IllegalStateException(
                            "Tiempo de espera agotado"
                    );
                }

                try {

                    ticketService.use(codigoTicket);

                    return "AUTORIZADO";

                } catch (ConflictException e) {

                    return "RECHAZADO";
                }
            };

            Future<String> empleadoA =
                    executor.submit(validar);

            Future<String> empleadoB =
                    executor.submit(validar);

            assertTrue(
                    preparados.await(10, TimeUnit.SECONDS)
            );

            // Liberar ambos hilos.
            inicio.countDown();

            List<String> resultados = List.of(
                    empleadoA.get(30, TimeUnit.SECONDS),
                    empleadoB.get(30, TimeUnit.SECONDS)
            );

            long autorizados = resultados.stream()
                    .filter("AUTORIZADO"::equals)
                    .count();

            long rechazados = resultados.stream()
                    .filter("RECHAZADO"::equals)
                    .count();

            assertEquals(1L, autorizados);
            assertEquals(1L, rechazados);

            TicketStatus estadoFinal = tx.execute(status ->
                    ticketRepository
                            .findByTicketCode(codigoTicket)
                            .orElseThrow()
                            .getStatus()
            );

            assertEquals(
                    TicketStatus.USED,
                    estadoFinal
            );

        } finally {

            executor.shutdownNow();

            if (!executor.awaitTermination(
                    30, TimeUnit.SECONDS)) {

                throw new IllegalStateException(
                        "Los hilos no finalizaron"
                );
            }

            // Eliminar exclusivamente los datos de esta prueba.
            tx.executeWithoutResult(status -> {

                jdbcTemplate.update(
                        "DELETE FROM tickets WHERE ticket_code = ?",
                        codigoTicket
                );

                jdbcTemplate.update(
                        "DELETE FROM events WHERE event_code = ?",
                        codigoEvento
                );

                jdbcTemplate.update(
                        "DELETE FROM users WHERE username = ?",
                        username
                );

                jdbcTemplate.update(
                        "DELETE FROM venues WHERE code = ?",
                        codigoVenue
                );
            });
        }
    }
}
