package org.terrevivante.journalists.application

import org.springframework.beans.factory.annotation.Autowired
import org.springframework.transaction.annotation.Transactional
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.configuration.IntegrationTestConfiguration
import org.terrevivante.journalists.domain.Medias
import org.terrevivante.journalists.domain.Persons
import kotlin.test.Test

class SavePersonIT : IntegrationTestConfiguration() {
    @Autowired
    private lateinit var persons: Persons

    @Autowired
    private lateinit var commandBus: CommandBus

    @Test
    fun testHandle() {
        SavePersonTester(commandBus, persons).testHandle()
    }

}