package com.scrylk.desafio_projedata;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class DesafioProjedataApplication {

	public static void main(String[] args) {
		SpringApplication.run(DesafioProjedataApplication.class, args);
	}

}
