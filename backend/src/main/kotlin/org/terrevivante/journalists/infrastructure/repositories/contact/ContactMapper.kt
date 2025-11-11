package org.terrevivante.journalists.infrastructure.repositories.contact

import org.mapstruct.Mapper
import org.terrevivante.journalists.domain.Contact
import org.terrevivante.journalists.domain.ContactId
import org.terrevivante.journalists.domain.MediaId
import org.terrevivante.journalists.domain.PersonId

@Mapper(componentModel = "spring")
abstract class ContactMapper {
    abstract fun toDB(contact: Contact): ContactDB

    abstract fun toDomain(contactDB: ContactDB): Contact

    fun toDBId(id: ContactId): ContactIdDB =
        ContactIdDB(personId = id.personId.value, mediaId = id.mediaId.value)

    fun toDomainId(idDB: ContactIdDB): ContactId = ContactId(
        personId = PersonId(idDB.personId),
        mediaId = MediaId(idDB.mediaId)
    )
}