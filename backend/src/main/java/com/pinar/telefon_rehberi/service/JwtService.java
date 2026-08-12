package com.pinar.telefon_rehberi.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.SignatureAlgorithm;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;

import java.util.Date;

@Service
public class JwtService {


    @Value("${JWT_SECRET}")
    private String SECRET_KEY;


    public String tokenOlustur(String email, String role){


        return Jwts.builder()

                .setSubject(email)

                .claim("role", role)

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(System.currentTimeMillis() + 1000 * 60 * 60)
                )

                .signWith(
                        SignatureAlgorithm.HS256,
                        SECRET_KEY
                )

                .compact();

    }

     public String emailGetir(String token){

        return Jwts.parser()

                .setSigningKey(SECRET_KEY)

                .parseClaimsJws(token)

                .getBody()

                .getSubject();

    }



    public boolean tokenGecerliMi(String token){

        try {

            Jwts.parser()

                    .setSigningKey(SECRET_KEY)

                    .parseClaimsJws(token);


            return true;


        } catch(Exception e){

            return false;

        }

    }


}