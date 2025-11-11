package org.terrevivante.journalists.domain

import jakarta.validation.Valid
import org.terrevivante.journalists.domain.validation.Validator

class Contact(
    @field:Valid
    val id: ContactId,
) {
//    constructor(personId: PersonId, mediaId: MediaId) : this(ContactId(personId, mediaId))
    init {
        Validator.validate(this)
    }

    // Equals and hashCode based on id only
    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is Contact) return false
        return id == other.id
    }

    override fun hashCode(): Int = id.hashCode()

    companion object {
        fun of(personId: PersonId, mediaId: MediaId) = Contact(ContactId(personId, mediaId))
    }
}

data class ContactId(
    @field:Valid
    val personId: PersonId,
    @field:Valid
    val mediaId: MediaId,
)

interface Contacts {
    fun save(contact: Contact)
    fun findById(id: ContactId): Contact?
}