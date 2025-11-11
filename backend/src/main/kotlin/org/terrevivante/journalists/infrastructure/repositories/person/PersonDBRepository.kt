package org.terrevivante.journalists.infrastructure.repositories.person


import org.springframework.data.jpa.repository.JpaRepository

interface PersonDBRepository : JpaRepository<PersonDB, String>