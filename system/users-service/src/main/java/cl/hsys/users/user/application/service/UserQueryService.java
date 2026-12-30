package cl.hsys.users.user.application.service;

import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import cl.hsys.users.user.application.port.in.UserQueryCase;
import cl.hsys.users.user.application.port.out.UserRepositoryPort;
import cl.hsys.users.user.domain.exception.UserNotFoundException;
import cl.hsys.users.user.domain.model.User;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserQueryService implements UserQueryCase {

    private final UserRepositoryPort userRepositoryPort;

    @Transactional(readOnly = true)
    public Page<User> findAll (Pageable pageable) {
        return userRepositoryPort.findAll(pageable);
    }
    
    @Transactional(readOnly = true)
    public User getById (UUID id) {
        return userRepositoryPort.findById(id)
                .orElseThrow(() -> new
                UserNotFoundException("User not found with id: " + id));
    }

}
