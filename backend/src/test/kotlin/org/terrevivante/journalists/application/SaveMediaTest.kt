package org.terrevivante.journalists.application

import org.assertj.core.api.Assertions.assertThat
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.domain.Media
import org.terrevivante.journalists.domain.Medias
import org.terrevivante.journalists.domain.one
import org.terrevivante.journalists.infrastructure.repositories.InMemoryMedias
import kotlin.test.Test

class SaveMediaTest() {

    private val tester = SaveMediaTester()

    @Test
    fun testHandle() {
        tester.testHandle()
    }
}

class SaveMediaTester(commandBus: CommandBus = CommandBus(), private val medias: Medias = InMemoryMedias()) {
    private val saveMedia: SaveMedia = SaveMedia(commandBus, medias)
    fun testHandle() {
        // Given
        val media = Media.one()
        val command = SaveMediaCommand(name = media.name, mediaId = media.id)
        // When
        saveMedia.handle(command)
        // Then
        assertThat(medias.findById(command.mediaId))
            .isEqualTo(media)
            .also {
                it.extracting { m -> m?.id }.isEqualTo(media.id)
                it.extracting { m -> m?.name }.isEqualTo(media.name)
            }
    }
}