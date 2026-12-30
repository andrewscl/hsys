package cl.hsys.clients.client.adapter.in.web.mapper;

import java.util.UUID;

import org.springframework.stereotype.Component;

import cl.hsys.clients.client.adapter.in.web.dto.ClientResponse;
import cl.hsys.clients.client.adapter.in.web.dto.UserRegisteredEvent;
import cl.hsys.clients.client.application.command.CreateClientCommand;
import cl.hsys.clients.client.domain.model.Client;

@Component
public class ClientWebMapper {

    public CreateClientCommand toCommand
                        (UserRegisteredEvent event, UUID newClientId) {
        return new CreateClientCommand(
            newClientId,
            event.userId(),
            event.companyName(),
            event.companyName(),
            event.taxId(),
            event.email(),
            event.phone(),
            event.timezone()
        );
    }

    public ClientResponse toResponse(Client client){
        if (client == null ) return null;
        return new ClientResponse(
            client.id(),
            client.name(),
            client.legalName(),
            client.taxId(),
            client.contactEmail(),
            client.contactPhone(),
            client.timezone(),
            client.active(),
            client.createdAt(),
            client.createdBy(),
            client.updatedAt(),
            client.updatedBy()
        );
    }

}
