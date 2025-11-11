package org.terrevivante.journalists.domain

import jakarta.validation.Valid
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotEmpty
import org.terrevivante.journalists.domain.validation.PhoneNumber
import org.terrevivante.journalists.domain.validation.Validator
import java.util.*


class Person(
    @field:Valid
    val id: PersonId = PersonId.new(),
    @field:NotBlank
    val name: String,
    @field:Valid
    val emails: List<PersonEmail> = emptyList(),
    @field:Valid
    val phones: List<Phone> = emptyList(),
) {
    init {
        Validator.validate(this)
    }

    // Equals and hashCode based on id only
    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is Person) return false
        return id == other.id
    }

    override fun hashCode(): Int = id.hashCode()

    companion object
}

data class PersonId(
    @field:NotBlank
    val value: String,
) {
    companion object {
        fun new(): PersonId = PersonId(UUID.randomUUID().toString())
    }
}

data class PersonEmail(
    @field:Email
    @field:NotEmpty
    val value: String,
)

data class Phone(
    @field:PhoneNumber
    @field:NotBlank
    val value: String,
)

interface Persons {
    fun save(person: Person)
    fun findById(id: PersonId): Person?
    fun exists(personId: PersonId): Boolean

}