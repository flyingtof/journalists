package org.terrevivante.journalists.configuration

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.terrevivante.journalists.application.SaveMedia
import org.terrevivante.journalists.application.commandhandling.CommandBus
import org.terrevivante.journalists.application.commandhandling.UnitOfWork
import org.terrevivante.journalists.domain.Medias

@Configuration
class DomainConfiguration {
    @Bean
    fun commandBus(unitOfWork: UnitOfWork): CommandBus = CommandBus(unitOfWork)

    @Bean
    fun saveMedia(commandBus: CommandBus, medias: Medias) = SaveMedia(commandBus, medias)
}