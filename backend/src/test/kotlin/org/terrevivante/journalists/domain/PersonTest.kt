package org.terrevivante.journalists.domain

import org.assertj.core.api.Assertions.assertThat
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import kotlin.test.Test

class PersonTest {

    @Test
    fun `contact with non empty name should be valid`() {
        Person.one(name = "John Doe").shouldBeValid()
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "   "])
    fun `contact with invalid name should not be valid`(invalidName: String) {
        shouldFailWithValidationError { Person.one(invalidName) }
    }


    @Test
    fun `contact should have a non empty id`() {
        val person = Person.one()
        assertThat(person.id).isNotNull()
        assertThat(person.id.value).isNotBlank()
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "   "])
    fun `contact with invalid id should not be valid`(invalidId: String) {
        shouldFailWithValidationError { Person.one(id = PersonId(invalidId)) }
    }

    @Test
    fun `contact with valid email should be valid`() {
        Person.one(email = PersonEmail("john@doe.com")).shouldBeValid()
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "   ", "contact-mail", "contact@"])
    fun `contact with invalid email should not be valid`(invalidEmail: String) {
        shouldFailWithValidationError { Person.one(email = PersonEmail(invalidEmail)) }
    }

    @ParameterizedTest
    @ValueSource(strings = ["01 23 45 67 89", "+33 1 23 45 67 89", "+33 01 23 45 67 89", "0123456789", "+33123456789", "01-23-45-67-89"])
    fun `contact with valid phone should be valid`(validPhone: String) {
        Person.one(phone = Phone(validPhone)).shouldBeValid()
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "   ", "invalid", "contact@mail.com", "12345", "+123", "01234567890"])
    fun `contact with invalid phone should not be valid`(invalidPhone: String) {
        shouldFailWithValidationError { Person.one(phone = Phone(invalidPhone)) }
    }

}