package org.terrevivante.journalists.application

import org.assertj.core.api.Assertions.assertThat
import org.assertj.core.api.Assertions.assertThatThrownBy
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.domain.Contact
import org.terrevivante.journalists.domain.ContactId
import org.terrevivante.journalists.domain.Contacts
import org.terrevivante.journalists.domain.Media
import org.terrevivante.journalists.domain.Medias
import org.terrevivante.journalists.domain.Person
import org.terrevivante.journalists.domain.Persons
import org.terrevivante.journalists.domain.one
import org.terrevivante.journalists.infrastructure.repositories.InMemoryContacts
import org.terrevivante.journalists.infrastructure.repositories.InMemoryMedias
import org.terrevivante.journalists.infrastructure.repositories.InMemoryPersons
import kotlin.test.Test

class SaveContactTest {
    private val tester = SaveContactTester()

    @Test
    fun `happy path`() {
        tester.`happy path`()
    }

    @Test
    fun `it should not save a contact if the person does not exist`() {
        tester.`it should not save a contact if the person does not exist`()
    }

    @Test
    fun `it should not save a contact if the media does not exist`() {
        tester.`it should not save a contact if the media does not exist`()
    }
}

class SaveContactTester(
    commandBus: CommandBus = CommandBus(),
    medias: Medias = InMemoryMedias(),
    persons: Persons = InMemoryPersons(),
    private val contacts: Contacts = InMemoryContacts(),
) {
    private val saveMedia = SaveMedia(commandBus, medias)
    private val savePerson = SavePerson(commandBus, persons)
    private val saveContact = SaveContact(commandBus, contacts, persons, medias)
    fun `happy path`() {
        // given
        val media = Media.one()
        saveMedia.handle(SaveMediaCommand.fromMedia(media))
        val person = Person.one()
        savePerson.handle(SavePersonCommand.fromPerson(person))
        val command = SaveContactCommand(person.id, media.id)
        // when
        saveContact.handle(command)
        // then
        assertThat(contacts.findById(ContactId(person.id, media.id)))
            .isEqualTo(Contact.of(person.id, media.id))
            .also {
                it.extracting { c -> c?.id?.personId }.isEqualTo(person.id)
                it.extracting { c -> c?.id?.mediaId }.isEqualTo(media.id)
            }
        contacts.findById(ContactId(person.id, media.id))
    }

    fun `it should not save a contact if the person does not exist`() {
        // given
        val media = Media.one()
        saveMedia.handle(SaveMediaCommand.fromMedia(media))
        val person = Person.one()
        val command = SaveContactCommand(person.id, media.id)
        // when / then
        assertThatThrownBy { saveContact.handle(command) }
            .isInstanceOf(PersonNotFoundException::class.java)
    }

    fun `it should not save a contact if the media does not exist`() {
        // given
        val media = Media.one()
        val person = Person.one()
        savePerson.handle(SavePersonCommand.fromPerson(person))
        val command = SaveContactCommand(person.id, media.id)
        // when / then
        assertThatThrownBy { saveContact.handle(command) }
            .isInstanceOf(MediaNotFoundException::class.java)
    }
}

fun SaveMediaCommand.Companion.fromMedia(media: Media) = SaveMediaCommand(name = media.name, mediaId = media.id)
fun SavePersonCommand.Companion.fromPerson(person: Person) =
    SavePersonCommand(personId = person.id, name = person.name, emails = person.emails, phones = person.phones)