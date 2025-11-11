package org.terrevivante.journalists.application

import org.springframework.beans.factory.annotation.Autowired
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.configuration.IntegrationTestConfiguration
import org.terrevivante.journalists.domain.Contacts
import org.terrevivante.journalists.domain.Medias
import org.terrevivante.journalists.domain.Persons
import kotlin.test.Test

class SaveContactIT : IntegrationTestConfiguration() {
    @Autowired
    private lateinit var contacts: Contacts

    @Autowired
    private lateinit var persons: Persons

    @Autowired
    private lateinit var medias: Medias

    @Autowired
    private lateinit var commandBus: CommandBus

    private fun tester() = SaveContactTester(commandBus, medias, persons, contacts)

    @Test
    fun `happy path`() {
        tester().`happy path`()
    }

    @Test
    fun `it should not save a contact if the person does not exist`() {
        tester().`it should not save a contact if the person does not exist`()
    }

    @Test
    fun `it should not save a contact if the media does not exist`() {
        tester().`it should not save a contact if the media does not exist`()
    }

}