package cl.hsys.clients.client.adapter.in.web.dto;

import java.time.Instant;
import java.util.UUID;

public record ClientResponse (
    UUID id,
    String name,
    String legalName,
    String taxId,
    String contactEmail,
    String contactPhone,
    String timezone,
    Boolean active,
    Instant createdAt,
    String createdBy,
    Instant updatedAt,
    String updatedBy
){}
