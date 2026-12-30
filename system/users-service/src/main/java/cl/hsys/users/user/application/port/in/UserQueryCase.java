package cl.hsys.users.user.application.port.in;

import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import cl.hsys.users.user.domain.model.User;

public interface UserQueryCase {

    User getById (UUID id);

    Page<User> findAll(Pageable pageable);

}
