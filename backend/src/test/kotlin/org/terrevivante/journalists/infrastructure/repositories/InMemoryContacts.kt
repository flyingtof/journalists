package org.terrevivante.journalists.infrastructure.repositories

import org.terrevivante.journalists.domain.Contact
import org.terrevivante.journalists.domain.ContactId
import org.terrevivante.journalists.domain.Contacts

class InMemoryContacts: Contacts {
    private val content = mutableMapOf<ContactId, Contact>()
    override fun save(contact: Contact) {
        content[contact.id] = contact
    }

    override fun findById(id: ContactId): Contact? = content[id]
}