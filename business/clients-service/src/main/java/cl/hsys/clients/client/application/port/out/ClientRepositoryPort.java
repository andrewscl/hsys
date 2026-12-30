package cl.hsys.clients.client.application.port.out;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import cl.hsys.clients.client.domain.model.Client;

public interface ClientRepositoryPort {

    Client save(Client client);

    Boolean existsByName(String name);

    Page<Client> findAll(Pageable pageable);

}
