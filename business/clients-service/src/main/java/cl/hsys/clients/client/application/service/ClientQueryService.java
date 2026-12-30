package cl.hsys.clients.client.application.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import cl.hsys.clients.client.application.port.in.ClientQueryCase;
import cl.hsys.clients.client.application.port.out.ClientRepositoryPort;
import cl.hsys.clients.client.domain.model.Client;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ClientQueryService implements ClientQueryCase {

    private final ClientRepositoryPort clientRepositoryPort;
    
    @Transactional(readOnly = true)
    public Page<Client> findAll (Pageable pageable) {
        return clientRepositoryPort.findAll(pageable);
    }
}
