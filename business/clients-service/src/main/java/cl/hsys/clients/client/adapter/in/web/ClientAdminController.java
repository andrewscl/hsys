package cl.hsys.clients.client.adapter.in.web;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import cl.hsys.clients.client.adapter.in.web.dto.ClientResponse;
import cl.hsys.clients.client.adapter.in.web.mapper.ClientWebMapper;
import cl.hsys.clients.client.application.port.in.ClientQueryCase;
import cl.hsys.clients.client.domain.model.Client;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/admin/clients")
@RequiredArgsConstructor
public class ClientAdminController {

    private final ClientQueryCase clientQueryCase;
    private final ClientWebMapper clientWebMapper;

    @GetMapping
    public ResponseEntity<Page<ClientResponse>> findAll (
        @PageableDefault(size = 10, sort = "name")
        Pageable pageable){

        Page<Client> page = clientQueryCase.findAll(pageable);
        Page<ClientResponse> responsePage =
                        page.map(clientWebMapper::toResponse);
        return ResponseEntity.ok(responsePage);
    }
}
