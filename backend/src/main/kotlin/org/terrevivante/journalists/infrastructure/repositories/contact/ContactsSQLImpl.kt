package org.terrevivante.journalists.infrastructure.repositories.contact


import org.terrevivante.journalists.domain.Contact
import org.terrevivante.journalists.domain.ContactId
import org.terrevivante.journalists.domain.Contacts
import org.springframework.stereotype.Repository

@Repository
class ContactsSQLImpl(
    private val jpaRepository: ContactDBRepository,
    private val mapper: ContactMapper
) : Contacts {
    override fun save(contact: Contact) {
        val db = mapper.toDB(contact)
        jpaRepository.save(db)
    }

    override fun findById(id: ContactId): Contact? {
        val dbId = mapper.toDBId(id)
        return jpaRepository.findById(dbId)
            .map { mapper.toDomain(it) }
            .orElse(null)
    }
}