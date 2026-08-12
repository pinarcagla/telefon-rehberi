package com.pinar.telefon_rehberi.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "kisiler")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Kisi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String sicilNo;

    @Column(nullable = false, length = 50)
    private String ad;

    @Column(nullable = false, length = 50)
    private String soyad;

    @Column(nullable = false, length = 100)
    private String birim;

    @Column(nullable = false, length = 20)
    private String telefon;


    @OneToOne
    @JoinColumn(name = "user_id", nullable = true)
    private User user;
}