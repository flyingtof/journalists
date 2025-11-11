package org.terrevivante.journalists.domain

import kotlin.test.Test

class ContactTest {

    private val person = Person.one()
    private val media = Media.one()

    @Test
    fun `a contact should reference a Person and a Media`() {
        val contact = Contact.of(personId = person.id, mediaId = media.id)
        contact.shouldBeValid()
    }

    @Test
    fun `a contact with empty mediaId should not be valid`() {
        shouldFailWithValidationError { Contact.of(personId = person.id, mediaId = MediaId("")) }
    }

    @Test
    fun `a contact with empty personId should not be valid`() {
        shouldFailWithValidationError { Contact.of(personId = PersonId(""), mediaId = media.id) }
    }
}