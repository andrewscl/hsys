package cl.hsys.auth.auth.adapter.in.web.mapper;

import org.springframework.stereotype.Component;

import cl.hsys.auth.auth.adapter.in.web.dto.UserClientAccessResponse;
import cl.hsys.auth.auth.application.command.CreateUserClientAccessCommand;
import cl.hsys.auth.auth.domain.UserClientAccess;
import cl.hsys.auth.registration.dto.MembershipCreateEvent;

@Component
public class UserClientAccessWebMapper {

    public CreateUserClientAccessCommand toCommand(
        MembershipCreateEvent event, String realUsername
    ) {
        return new CreateUserClientAccessCommand(
            event.userId(),
            realUsername,
            event.clientId(),
            event.businessRole(),
            event.companyName()
        );
    }

    public UserClientAccessResponse toResponse(
        UserClientAccess userClientAccess
    ) {
        return new UserClientAccessResponse(
            userClientAccess.id(),
            userClientAccess.userId(),
            userClientAccess.username(),
            userClientAccess.clientId(),
            userClientAccess.businessRole(),
            userClientAccess.companyName()
        );
    }

}
