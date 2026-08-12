package com.pinar.telefon_rehberi.dto;


import com.pinar.telefon_rehberi.entity.Role;
import com.pinar.telefon_rehberi.entity.User;

import lombok.AllArgsConstructor;
import lombok.Getter;


@Getter
@AllArgsConstructor
public class UserResponseDTO {


    private Long id;

    private String name;

    private String surname;

    private String email;

    private Role role;



    public static UserResponseDTO fromEntity(User user){

        return new UserResponseDTO(

                user.getId(),
                user.getName(),
                user.getSurname(),
                user.getEmail(),
                user.getRole()

        );

    }

}