// MediaMapper.kt
package org.terrevivante.journalists.infrastructure.repositories.media

import org.mapstruct.Mapper
import org.terrevivante.journalists.domain.Media
import org.terrevivante.journalists.domain.MediaId

@Mapper(componentModel = "spring")
abstract class MediaMapper {
    abstract fun toDB(media: Media): MediaDB
    abstract fun toDomain(mediaDB: MediaDB): Media

    fun toId(id: String): MediaId = MediaId(id)
    fun fromId(id: MediaId): String = id.value
}