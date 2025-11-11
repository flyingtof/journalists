package org.terrevivante.journalists.application

import org.terrevivante.journalists.application.commandhandling.Command
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.application.commandhandling.CommandHandler
import org.terrevivante.journalists.domain.Contact
import org.terrevivante.journalists.domain.ContactId
import org.terrevivante.journalists.domain.Contacts
import org.terrevivante.journalists.domain.MediaId
import org.terrevivante.journalists.domain.Medias
import org.terrevivante.journalists.domain.PersonId
import org.terrevivante.journalists.domain.Persons

class SaveContact(
    private val commandBus: CommandBus, contacts: Contacts, persons: Persons,
    medias: Medias,
) {
    init {
        commandBus.register(
            SaveContactCommand::class.java,
            SaveContactCommandHandler(contacts, persons, medias)
        )
    }

    fun handle(command: SaveContactCommand) {
        commandBus.dispatch(command)
    }
}

data class SaveContactCommand(
    val personId: PersonId,
    val mediaId: MediaId,
) : Command

private class SaveContactCommandHandler(
    private val contacts: Contacts,
    private val persons: Persons,
    private val medias: Medias,
) :
    CommandHandler<SaveContactCommand> {
    override fun handle(command: SaveContactCommand) {
        if (!persons.exists(command.personId)) {
            throw PersonNotFoundException(command.personId)
        }
        if (!medias.exists(command.mediaId)) {
            throw MediaNotFoundException(command.mediaId)
        }
        val contact = Contact(ContactId(command.personId, command.mediaId))
        contacts.save(contact)
    }
    /*
        }
    */
}

data class PersonNotFoundException(val personId: PersonId) : Exception("Person with id $personId not found")
data class MediaNotFoundException(val mediaId: MediaId) : Exception("Media with id $mediaId not found")

