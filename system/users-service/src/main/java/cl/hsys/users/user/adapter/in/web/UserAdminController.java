package cl.hsys.users.user.adapter.in.web;

import java.util.UUID;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import cl.hsys.users.user.adapter.in.web.dto.UserResponse;
import cl.hsys.users.user.adapter.in.web.mapper.UserWebMapper;
import cl.hsys.users.user.application.port.in.UserQueryCase;
import cl.hsys.users.user.domain.model.User;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/admin/users")
@RequiredArgsConstructor
public class UserAdminController {

    private final UserWebMapper userWebMapper;
    private final UserQueryCase userQueryCase;

    // Listar todos
    @GetMapping
    public ResponseEntity<Page<UserResponse>> findAll (
            @PageableDefault(size = 10, sort = "username")
            Pageable pageable){

        Page<User> page = userQueryCase.findAll(pageable);

        Page<UserResponse> responsePage =
                                page.map(userWebMapper::toResponse);

        return ResponseEntity.ok(responsePage);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUser(@PathVariable UUID id) {

        return ResponseEntity.ok(userWebMapper
                                .toResponse(userQueryCase.getById(id)));
    }

}
