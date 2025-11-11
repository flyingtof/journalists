package org.terrevivante.journalists.infrastructure.repositories.contact

import org.springframework.data.jpa.repository.JpaRepository

interface ContactDBRepository : JpaRepository<ContactDB, ContactIdDB>