package cl.hsys.clients.client.application.port.in;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import cl.hsys.clients.client.domain.model.Client;

public interface ClientQueryCase {

    Page<Client> findAll (Pageable pageable);

}
