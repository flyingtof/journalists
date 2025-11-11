package org.terrevivante.journalists.infrastructure.repositories

import org.terrevivante.journalists.domain.Person
import org.terrevivante.journalists.domain.PersonId
import org.terrevivante.journalists.domain.Persons

class InMemoryPersons: Persons {
    private val content: MutableMap<PersonId, Person> = mutableMapOf()
    override fun save(person: Person) {
        content[person.id] = person
    }

    override fun findById(id: PersonId): Person? = content[id]

    override fun exists(personId: PersonId): Boolean = content.containsKey(personId)
}
