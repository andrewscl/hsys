package cl.hsys.auth.auth.adapter.in.web.dto;

import java.util.UUID;

public record UserClientAccessResponse (
    UUID id,
    UUID userId,
    String username,
    UUID clientId,
    String businessRole,
    String companyName
){

}
