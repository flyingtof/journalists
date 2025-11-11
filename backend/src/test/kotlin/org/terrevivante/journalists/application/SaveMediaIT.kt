package org.terrevivante.journalists.application

import org.springframework.beans.factory.annotation.Autowired
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.configuration.IntegrationTestConfiguration
import org.terrevivante.journalists.domain.Medias
import kotlin.test.Test

class SaveMediaIT : IntegrationTestConfiguration() {
    @Autowired
    private lateinit var medias: Medias

    @Autowired
    private lateinit var commandBus: CommandBus

    @Test
    fun testHandle() {
        SaveMediaTester(commandBus, medias).testHandle()
    }

}