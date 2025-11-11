package org.terrevivante.journalists.application

import org.terrevivante.journalists.application.commandhandling.Command
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.application.commandhandling.CommandHandler
import org.terrevivante.journalists.domain.Person
import org.terrevivante.journalists.domain.PersonEmail
import org.terrevivante.journalists.domain.PersonId
import org.terrevivante.journalists.domain.Persons
import org.terrevivante.journalists.domain.Phone

class SavePerson(private val commandBus: CommandBus, persons: Persons) {

    init {
        commandBus.register(SavePersonCommand::class.java, SavePersonCommandHandler(persons))
    }

    fun handle(command: SavePersonCommand) {
        commandBus.dispatch(command)
    }
}

data class SavePersonCommand(
    val personId: PersonId,
    val name: String,
    val emails: List<PersonEmail>,
    val phones: List<Phone>,
) : Command {
    companion object
}

private class SavePersonCommandHandler(private val medias: Persons) : CommandHandler<SavePersonCommand> {
    override fun handle(command: SavePersonCommand) {
        val person = Person(
            id = command.personId,
            name = command.name,
            emails = command.emails,
            phones = command.phones
        )
        medias.save(person)
    }
}
