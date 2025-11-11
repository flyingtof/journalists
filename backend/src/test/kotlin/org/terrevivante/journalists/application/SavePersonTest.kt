package org.terrevivante.journalists.application

import org.assertj.core.api.Assertions.assertThat
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.domain.Person
import org.terrevivante.journalists.domain.Persons
import org.terrevivante.journalists.domain.one
import org.terrevivante.journalists.infrastructure.repositories.InMemoryPersons
import kotlin.test.Test

class SavePersonTest {

    private val persons = InMemoryPersons()

    @Test
    fun testHandle() {
        SavePersonTester(persons = persons).testHandle()
    }
}

class SavePersonTester(private val commandBus: CommandBus = CommandBus(), private val persons: Persons) {
    private val savePerson = SavePerson(commandBus, persons)
    fun testHandle() {
        // Given
        val person = Person.one()
        val command =
            SavePersonCommand(personId = person.id, name = person.name, emails = person.emails, phones = person.phones)
        // When
        savePerson.handle(command)
        // Then
        assertThat(persons.findById(command.personId))
            .isEqualTo(person)
            .also {
                it.extracting { p -> p?.id }.isEqualTo(person.id)
                it.extracting { p -> p?.name }.isEqualTo(person.name)
                it.extracting { p -> p?.emails }.isEqualTo(person.emails)
                it.extracting { p -> p?.phones }.isEqualTo(person.phones)
            }
    }
}