package org.terrevivante.journalists.infrastructure.repositories.media

import org.springframework.data.jpa.repository.JpaRepository

interface MediaDBRepository : JpaRepository<MediaDB, String>