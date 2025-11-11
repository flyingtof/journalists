package org.terrevivante.journalists.application

import org.terrevivante.journalists.application.commandhandling.Command
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.application.commandhandling.CommandHandler
import org.terrevivante.journalists.domain.Media
import org.terrevivante.journalists.domain.MediaId
import org.terrevivante.journalists.domain.Medias

class SaveMedia(private val commandBus: CommandBus, medias: Medias) {
    init {
        commandBus.register(SaveMediaCommand::class.java, SaveMediaCommandHandler(medias))
    }

    fun handle(command: SaveMediaCommand) {
        commandBus.dispatch(command)
    }
}

private class SaveMediaCommandHandler(private val medias: Medias) : CommandHandler<SaveMediaCommand> {
    override fun handle(command: SaveMediaCommand) {
        val media = Media(id = command.mediaId, name = command.name)
        medias.save(media)
    }
}

data class SaveMediaCommand(val name: String, val mediaId: MediaId) : Command {
    companion object
}