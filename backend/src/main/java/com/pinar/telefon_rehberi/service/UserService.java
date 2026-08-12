package com.pinar.telefon_rehberi.service;


import com.pinar.telefon_rehberi.dto.LoginRequestDTO;
import com.pinar.telefon_rehberi.dto.LoginResponseDTO;
import com.pinar.telefon_rehberi.dto.RegisterRequestDTO;

import com.pinar.telefon_rehberi.entity.Role;
import com.pinar.telefon_rehberi.entity.User;
import com.pinar.telefon_rehberi.entity.Kisi;
import com.pinar.telefon_rehberi.dto.UserResponseDTO;
import com.pinar.telefon_rehberi.dto.ProfileResponseDTO;
import com.pinar.telefon_rehberi.dto.ProfileUpdateDTO;

import com.pinar.telefon_rehberi.repository.UserRepository;
import com.pinar.telefon_rehberi.repository.KisiRepository;


import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;



@Service
public class UserService {


    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    private final KisiRepository kisiRepository;



    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            KisiRepository kisiRepository

    ){

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.kisiRepository = kisiRepository;

    }



    // Register

    public UserResponseDTO register(RegisterRequestDTO request){


        if(userRepository.existsByEmail(request.getEmail())){

            throw new RuntimeException("Bu email zaten kayıtlı.");

        }



        User user = User.builder()

                .name(request.getName())

                .surname(request.getSurname())

                .email(request.getEmail())

                .password(
                        passwordEncoder.encode(request.getPassword())
                )

                .role(Role.ROLE_USER)

                .build();



      User savedUser = userRepository.save(user);



Kisi kisi = new Kisi();

kisi.setAd(request.getName());

kisi.setSoyad(request.getSurname());

kisi.setBirim(request.getBirim());

kisi.setTelefon(request.getTelefon());

kisi.setUser(savedUser);

Kisi sonKisi = kisiRepository.findTopByOrderBySicilNoDesc();

String yeniSicilNo;


if(sonKisi == null){

    yeniSicilNo = "1001";

}
else {

    int sonSicil = Integer.parseInt(
            sonKisi.getSicilNo()
    );

    yeniSicilNo = String.valueOf(
            sonSicil + 1
    );

}


kisi.setSicilNo(yeniSicilNo);

kisiRepository.save(kisi);




return UserResponseDTO.fromEntity(savedUser);

    }

   //profil update

   public ProfileResponseDTO updateProfile(
        String email,
        ProfileUpdateDTO dto
){

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("Kullanıcı bulunamadı")
            );


    Kisi kisi = kisiRepository.findByUserId(user.getId())
            .orElseThrow(() ->
                    new RuntimeException("Kişi bulunamadı")
            );


    kisi.setAd(dto.getAd());

    kisi.setSoyad(dto.getSoyad());

    kisi.setBirim(dto.getBirim());

    kisi.setTelefon(dto.getTelefon());


    kisiRepository.save(kisi);


    return ProfileResponseDTO.fromEntity(kisi);

}



    // Login

    public LoginResponseDTO login(LoginRequestDTO request){


        User user = userRepository.findByEmail(request.getEmail())

                .orElseThrow(() ->
                        new RuntimeException("Email veya şifre hatalı")
                );



        if(!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )){


            throw new RuntimeException("Email veya şifre hatalı");


        }



        String token = jwtService.tokenOlustur(
                user.getEmail(),
                user.getRole().name()
        );



        return new LoginResponseDTO(

                token,

                user.getRole().name()

        );

    }


    public ProfileResponseDTO getProfile(String email){

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("Kullanıcı bulunamadı")
            );

    Kisi kisi = kisiRepository.findByUserId(user.getId())
            .orElseThrow(() ->
                    new RuntimeException("Kişi bulunamadı")
            );

    return ProfileResponseDTO.fromEntity(kisi);

}

}