package org.terrevivante.journalists.infrastructure.repositories.person


import org.mapstruct.Mapper
import org.terrevivante.journalists.domain.Person
import org.terrevivante.journalists.domain.PersonEmail
import org.terrevivante.journalists.domain.PersonId
import org.terrevivante.journalists.domain.Phone

@Mapper(componentModel = "spring")
abstract class PersonMapper {
    abstract fun toDB(person: Person): PersonDB
    abstract fun toDomain(personDB: PersonDB): Person

    fun fromId(id: String) = PersonId(id)
    fun toId(personId: PersonId) = personId.value
    fun fromEmail(email: PersonEmail ) = email.value
    fun toEmail(email: String) = PersonEmail(email)
    fun fromPhone(phone: Phone) = phone.value
    fun toPhone(phone: String) = Phone(phone)
}