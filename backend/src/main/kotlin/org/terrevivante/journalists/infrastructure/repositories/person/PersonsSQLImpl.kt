package org.terrevivante.journalists.infrastructure.repositories.person

import org.springframework.stereotype.Repository
import org.terrevivante.journalists.domain.Person
import org.terrevivante.journalists.domain.PersonId
import org.terrevivante.journalists.domain.Persons

@Repository
class PersonsSQLImpl(
    private val jpaRepository: PersonDBRepository,
    private val mapper: PersonMapper,
) : Persons {
    override fun save(person: Person) {
        val db = mapper.toDB(person)
        jpaRepository.save(db)
    }

    override fun findById(id: PersonId): Person? {
        return jpaRepository.findById(id.value)
            .map { mapper.toDomain(it) }
            .orElse(null)
    }

    override fun exists(personId: PersonId): Boolean = jpaRepository.existsById(personId.value)
}