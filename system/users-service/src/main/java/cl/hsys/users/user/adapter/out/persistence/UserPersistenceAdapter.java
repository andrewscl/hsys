package cl.hsys.users.user.adapter.out.persistence;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import cl.hsys.users.user.adapter.out.persistence.entity.JpaUser;
import cl.hsys.users.user.adapter.out.persistence.mapper.UserPersistenceMapper;
import cl.hsys.users.user.adapter.out.persistence.repository.UserJpaRepository;
import cl.hsys.users.user.application.port.out.UserRepositoryPort;
import cl.hsys.users.user.domain.model.User;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class UserPersistenceAdapter implements UserRepositoryPort {
    
    private final UserJpaRepository userJpaRepository;
    private final UserPersistenceMapper mapper;

    @Override
    @Transactional
    public User save(User user) {
        JpaUser jpaUser = mapper.toEntity(user);
        JpaUser saved = userJpaRepository.save(jpaUser);
        return mapper.toDomain(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public Boolean existsByUsername(String username) {
        return userJpaRepository.existsByUsername(username);
    }

    @Override
    @Transactional(readOnly = true)
    public Boolean existsByMail(String mail) {
        return userJpaRepository.existsByMail(mail);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findById(UUID id) {
        return userJpaRepository.findById(id).map(mapper::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<User> findAll(Pageable pageable){
        return userJpaRepository.findAll(pageable)
                .map(mapper::toDomain);
    }

}
